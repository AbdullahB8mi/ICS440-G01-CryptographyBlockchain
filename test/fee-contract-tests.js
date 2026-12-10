const { ethers } = require('ethers');
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');
const art = require(path.join(root, 'artifacts.json'));

const p = new ethers.JsonRpcProvider('http://127.0.0.1:8545');
const SALT = '43240dc0';
const H = r => ethers.keccak256(ethers.toUtf8Bytes(SALT + r));

let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

async function rejects(pr, msg, label) {
  try {
    await (await pr).wait?.();
    ok(false, label + ' (no revert)');
  } catch (e) {
    const t = (e.reason || e.shortMessage || e.message);
    ok(t.includes(msg), label + ' -> ' + t.slice(0, 80));
  }
}

(async () => {
  const inst = await p.getSigner(0), verifier = await p.getSigner(1), other = await p.getSigner(2);
  const reg = await (await new ethers.ContractFactory(art.CredentialRegistry.abi, art.CredentialRegistry.bytecode, inst).deploy('KFUPM-43240dc0')).waitForDeployment();
  const FEE = ethers.parseEther('0.0001');

  await rejects(new ethers.ContractFactory(art.VerificationFee.abi, art.VerificationFee.bytecode, inst).deploy(await other.getAddress(), FEE), 'Registry is not a contract', 'deploy with EOA as registry');

  const vf = await (await new ethers.ContractFactory(art.VerificationFee.abi, art.VerificationFee.bytecode, inst).deploy(await reg.getAddress(), FEE)).waitForDeployment();

  const raw = 'Sara Al-Harbi|Information Systems|2026-06-30|3.72';
  await (await reg.issueCredential('ID-1', H(raw), await other.getAddress())).wait();

  const v = vf.connect(verifier);
  await rejects(v.requestVerification('ID-1', H(raw)), 'Send exactly', 'no fee');
  await rejects(v.requestVerification('ID-1', H(raw), { value: FEE + 1n }), 'Send exactly', 'overpay');

  let r = await (await v.requestVerification('ID-1', H(raw), { value: FEE })).wait();
  let ev = vf.interface.parseLog(r.logs[0]);
  ok(ev.name === 'VerificationRequested' && ev.args.exists && ev.args.isValid && ev.args.hashMatches && ev.args.requestId === 1n && ev.args.feePaid === FEE, 'paid verify authentic: ' + ev.args.slice(4, 7));

  r = await (await v.requestVerification('ID-1', H(raw.replace('3.72', '3.92')), { value: FEE })).wait();
  ev = vf.interface.parseLog(r.logs[0]);
  ok(ev.args.exists && ev.args.isValid && !ev.args.hashMatches, 'paid verify tampered -> hashMatches false');

  r = await (await v.requestVerification('NOPE', H(raw), { value: FEE })).wait();
  ev = vf.interface.parseLog(r.logs[0]);
  ok(!ev.args.exists && !ev.args.isValid && !ev.args.hashMatches, 'paid verify unknown -> exists false');

  ok((await p.getBalance(await vf.getAddress())) === FEE * 3n, 'contract holds 3 fees');
  ok((await vf.requestsBy(await verifier.getAddress())) === 3n && (await vf.totalRequests()) === 3n, 'counters');

  await rejects(v.withdrawFees(), 'Caller is not the institution', 'verifier withdraw');
  await rejects(v.setFee(1n), 'Caller is not the institution', 'verifier setFee');

  const before = await p.getBalance(await inst.getAddress());
  await new Promise(z => setTimeout(z, 500));
  const wtx = await vf.withdrawFees();
  r = await wtx.wait();
  console.log('withdraw status', r.status, 'logs', r.logs.length, 'bal now', await p.getBalance(await vf.getAddress()), 'blk', r.blockNumber, await p.getBlockNumber());

  const after = await p.getBalance(await inst.getAddress(), r.blockNumber);
  ok(after - before + r.gasUsed * r.gasPrice === FEE * 3n, 'institution received fees');
  ok((await p.getBalance(await vf.getAddress(), r.blockNumber)) === 0n, 'contract emptied');

  await new Promise(z => setTimeout(z, 500));
  await rejects(vf.withdrawFees(), 'No fees', 'withdraw when empty');

  await (await vf.setFee(ethers.parseEther('0.0002'))).wait();
  ok((await vf.fee()) === ethers.parseEther('0.0002'), 'setFee by institution');

  await (await reg.revokeCredential('ID-1')).wait();
  r = await (await v.requestVerification('ID-1', H(raw), { value: ethers.parseEther('0.0002') })).wait();
  ev = vf.interface.parseLog(r.logs[0]);
  ok(ev.args.exists && !ev.args.isValid && ev.args.hashMatches, 'paid verify after revoke -> isValid false');

  console.log(`\n${pass} passed, ${fail} failed`);
  fs.writeFileSync(path.join(root, 'local.json'), JSON.stringify({ reg: await reg.getAddress(), vf: await vf.getAddress() }));
})().catch(e => { console.error(e); process.exit(1); });