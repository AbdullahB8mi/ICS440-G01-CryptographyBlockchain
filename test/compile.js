const solc = require('solc');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const sources = {};
for (const f of ['CredentialRegistry.sol', 'VerificationFee.sol']) {
  sources[f] = { content: fs.readFileSync(path.join(root, 'contracts', f), 'utf8') };
}

const out = JSON.parse(solc.compile(JSON.stringify({
  language: 'Solidity',
  sources,
  settings: {
    optimizer: { enabled: false },
    outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } }
  }
})));

(out.errors || []).forEach(e => console.log(e.severity, e.formattedMessage));

const art = {};
for (const f in out.contracts) {
  for (const n in out.contracts[f]) {
    art[n] = {
      abi: out.contracts[f][n].abi,
      bytecode: '0x' + out.contracts[f][n].evm.bytecode.object
    };
  }
}

fs.writeFileSync(path.join(root, 'artifacts.json'), JSON.stringify(art));
console.log('compiled', Object.keys(art), solc.version());