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

- [x] Group parameters derived and verified in Remix (`HashCheck` test contract)
- [x] Smart contract written (`contracts/CredentialRegistry.sol`)
- [x] Contract deployed to Sepolia and source verified on Etherscan
- [x] Sample dataset with an Information Systems credential (`data/sample_credentials.json`)
- [x] Credential issued, verified, revoked, and re-verified on Sepolia
- [x] Non-institution issue rejected by the contract (`Caller is not the institution`)
- [x] Frontend issuer and verifier pages built and tested on Sepolia
- [x] Rejected MetaMask request handled and tested
- [ ] Wrong-network message tested on the page
- [ ] Demo rehearsal with all members
- [ ] Report

## Repository Layout

```
contracts/
  CredentialRegistry.sol    Main contract
  test/HashCheck.sol        Test contract that verifies the instCode on-chain
frontend/
  index.html                Issuer and verifier pages (single file)
data/
  sample_credentials.json   Sample credential and salted hash
docs/                       Report drafts
TODO.md                     Remaining work for the team
```

## Setup

1. Install MetaMask and switch to the Sepolia test network.
2. Fund the institution wallet with Sepolia ETH from a faucet.
3. Deploy `contracts/CredentialRegistry.sol` from Remix with the constructor argument `KFUPM-43240dc0`, using the institution wallet.
4. Set `CONTRACT_ADDRESS` at the top of `frontend/index.html` to the deployed address.
5. Open the frontend in a browser:
   - Double-click `frontend/index.html`, or
   - Run `python -m http.server 8000 --bind 127.0.0.1` in the project folder, then open `http://localhost:8000/frontend/index.html`.
6. The page needs an internet connection (for the ethers CDN and the Sepolia node). The Verifier works without MetaMask. The Issuer needs MetaMask on Sepolia, using the institution account.

## Deployment

- Network: Sepolia
- Contract name: CredentialRegistry
- Contract address: `0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`
- Verified source: https://sepolia.etherscan.io/address/0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5#code
- Institution wallet: `0x4D11F7dE4B5c9005a3826d39bebC048879BA3eDB`
- Constructor argument: `KFUPM-43240dc0`
- Deployment transaction: `0x4bc85dda0f2a4718c9735e2392609c8f154008edf0c758cabe293a1f7a43b0e2`

## Test Transactions (Sepolia)

| Action | Credential ID | Transaction hash | Notes |
|---|---|---|---|
| Issue (Remix) | `ICS440-G01-IS-0001` | `0x4850af1a2b3fc54b314baf0358699558e20fdfc322f29553d46f94b3f01c39b5` | Shown on Etherscan as `Redeem Delegations` (MetaMask EIP-7702) |
| Revoke (Remix) | `ICS440-G01-IS-0001` | `0xb6e08924d61f17669bed2eaa3021eef2c353632b2387fa1c553c542c1925ba38` | Same delegation method |
| Issue (frontend) | `ICS440-G01-IS-0003` | `0x095e97d3bd600062685206b86503bbbae543554f7a21ecf0d85a41594d4c2cd1` | Signed hash and JSON file downloaded; verified AUTHENTIC |
| Revoke (frontend) | `ICS440-G01-IS-0003` | `0x2665361948dc05aca784741118df3a2a22d63317031f8a45b0a57bd681cf6147` | Verifier then reports Revoked, NOT AUTHENTIC |
| Issue (frontend, testing) | `ICS440-G01-IS-0004` | `0xb69fdb554281d58c833461fcbafde5ab88baedb8b1b8b14e0c316537cf613f15` | Issued during testing and kept on-chain |
| Failed issue (non-institution account) | `ICS440-G01-IS-0002` | `0x46c1284e3e273cbda087fdcb4618499a065024c1ea5bcc8db92c26f6fe4ad583` | Reverted with `Caller is not the institution` |

## Security Notes

Secrets (seed phrases, private keys) are never stored in this repository. The `.gitignore` excludes `.env`, keys, and wallet files.