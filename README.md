# ICS 440 Project: Decentralized Academic Credential Verification

Term 261, Group G01, KFUPM

## Group Members

| Name | KFUPM ID |
|---|---|
| Abdullah Al Buqami | 202180530 |
| Mohammed Alzaid | 202272600 |
| Ali Shamah | 202362930 |

## Group-Specific Parameters

| Field | Value | How it was derived |
|---|---|---|
| Group number | G01 | Assigned group |
| Institution code (instCode) | `43240dc0` | First 8 hex characters of keccak256 of the sorted, concatenated IDs `202180530202272600202362930` |
| Institution name | `KFUPM-43240dc0` | "KFUPM-" + instCode, passed to the constructor |
| Assigned degree program | Information Systems | Group 1 mod 5 = 1, per Appendix A |
| Credential hash salt | `43240dc0` | instCode is prepended to the raw credential data before hashing |

## Project Status

Core requirements:
- [x] Group parameters derived and verified in Remix (`HashCheck` test contract)
- [x] Smart contract written (`contracts/CredentialRegistry.sol`)
- [x] Contract deployed to Sepolia and source verified on Etherscan
- [x] Sample dataset with an Information Systems credential (`data/sample_credentials.json`)
- [x] Credential issued, verified, revoked, and re-verified on Sepolia
- [x] Non-institution issue rejected by the contract (`Caller is not the institution`)
- [x] Frontend issuer and verifier pages built and tested on Sepolia
- [x] Rejected MetaMask request handled and tested
- [ ] Wrong-network message tested on the page
- [ ] Phone-width layout check at 375 px
- [ ] Demo rehearsal with all members
- [ ] Report (Section 2 diagram, Section 6 screenshots, length check)

Bonus features:
- [x] QR code verification: issue, download QR, verify by QR image (tested on Sepolia)
- [x] Verification fee contract deployed to Sepolia
- [ ] Verification fee contract verified on Etherscan
- [x] Paid verification tested on Sepolia (receipt #1)
- [x] Local tests for the fee contract (`test/fee-contract-tests.js`)

## Repository Layout

```
contracts/
  CredentialRegistry.sol    Main contract (unchanged)
  VerificationFee.sol       Verification fee contract (bonus, separate from the registry)
  test/HashCheck.sol        Test contract that verifies the instCode on-chain
frontend/
  index.html                Issuer, holder, and verifier pages (single file)
data/
  sample_credentials.json   Sample credential and salted hash
test/
  compile.js                Compiles both contracts for the local tests
  fee-contract-tests.js     15 local checks for the fee contract
docs/
  ICS440_..._ProjectReport  Report drafts
  README-bonus-section.md   Bonus feature details
  architecture-diagram.png  Architecture diagram (Section 2)
SETUP.md                    Setup guide for teammates
TODO.md                     Remaining work for the team
```

## Setup

See `SETUP.md` for the full guide. In short:

1. Install MetaMask and switch to the Sepolia test network.
2. Fund the institution wallet with Sepolia ETH from a faucet.
3. Set `CONTRACT_ADDRESS` and `FEE_CONTRACT_ADDRESS` at the top of `frontend/index.html`.
4. Run the frontend from the project root:
   ```bash
   python -m http.server 8000 --bind 127.0.0.1
   ```
   Then open `http://localhost:8000/frontend/index.html`.
5. The Verifier and Holder pages need no wallet. The Issuer needs MetaMask on Sepolia, using the institution account.

To run the local tests of the fee contract:

```bash
npm i solc@0.8.24 ethers@6 hardhat@2
npx hardhat node                          # in a separate terminal
node test/compile.js && node test/fee-contract-tests.js
```

The local tests use solc 0.8.24. The deployed contracts were compiled with 0.8.34, which is the version Etherscan verified.

## Deployment

### Core contract
- Network: Sepolia
- Contract name: CredentialRegistry
- Contract address: `0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`
- Verified source: https://sepolia.etherscan.io/address/0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5#code
- Institution wallet: `0x4D11F7dE4B5c9005a3826d39bebC048879BA3eDB`
- Constructor argument: `KFUPM-43240dc0`
- Deployment transaction: `0x4bc85dda0f2a4718c9735e2392609c8f154008edf0c758cabe293a1f7a43b0e2`

### Verification fee contract (bonus)
- Network: Sepolia
- Contract name: VerificationFee
- Contract address: `0xE384f4a074D2D815CEb2D23221F5A35E47C8e494`
- Constructor arguments: `registryAddress` = `0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`, `initialFee` = `100000000000000` (0.0001 SepoliaETH)
- Deployment transaction: `[fill in: creation transaction from Etherscan's "Contract Creator" field]`
- Verified source: `[pending]`

## Test Transactions (Sepolia)

| Action | Credential ID | Transaction hash | Notes |
|---|---|---|---|
| Issue (Remix) | `ICS440-G01-IS-0001` | `0x4850af1a2b3fc54b314baf0358699558e20fdfc322f29553d46f94b3f01c39b5` | Shown on Etherscan as `Redeem Delegations` (MetaMask EIP-7702) |
| Revoke (Remix) | `ICS440-G01-IS-0001` | `0xb6e08924d61f17669bed2eaa3021eef2c353632b2387fa1c553c542c1925ba38` | Same delegation method |
| Issue (frontend) | `ICS440-G01-IS-0003` | `0x095e97d3bd600062685206b86503bbbae543554f7a21ecf0d85a41594d4c2cd1` | Signed hash and JSON file downloaded; verified AUTHENTIC |
| Revoke (frontend) | `ICS440-G01-IS-0003` | `0x2665361948dc05aca784741118df3a2a22d63317031f8a45b0a57bd681cf6147` | Verifier then reports Revoked, NOT AUTHENTIC |
| Issue (frontend, testing) | `ICS440-G01-IS-0004` | `0xb69fdb554281d58c833461fcbafde5ab88baedb8b1b8b14e0c316537cf613f15` | Issued during testing and kept on-chain |
| Issue (frontend, demo) | `ICS440-G01-IS-0005` | `0x3b975a6ee542545a674099ffb3c8aa51bf7fe1676470c59a96ac7d150f3b0ec0` | Demo credential for QR verification and the paid check |
| Paid verification (fee contract) | `ICS440-G01-IS-0005` | `0x4b2f9d6effe40bc2fe48b9d09d8587ab2fdb155fc2243f6773d8a569351e8680` | Receipt #1, fee 0.0001 SepoliaETH, all checks true |
| Failed issue (non-institution account) | `ICS440-G01-IS-0002` | `0x46c1284e3e273cbda087fdcb4618499a065024c1ea5bcc8db92c26f6fe4ad583` | Reverted with `Caller is not the institution` |

## Security Notes

Secrets (seed phrases, private keys) are never stored in this repository. The `.gitignore` excludes `.env`, keys, wallet files, `node_modules/`, and the generated `artifacts.json` and `local.json`.