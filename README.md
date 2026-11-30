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

- [x] Group parameters derived and verified in Remix
- [ ] Smart contract written
- [ ] Contract deployed to Sepolia
- [ ] Frontend (issuer and verifier pages)
- [ ] Sample dataset with Information Systems credentials
- [ ] Demo tested (issue, revoke, verify)
- [ ] Report

## Repository Layout

```
contracts/   Solidity contract (CredentialRegistry.sol)
frontend/    Issuer and verifier web pages
data/        Sample credential data
docs/        Report drafts and screenshots
```

## Setup (to be completed)

1. Install MetaMask and switch to the Sepolia test network.
2. Fund the institution wallet with Sepolia ETH from a faucet.
3. Deploy `contracts/CredentialRegistry.sol` from Remix with the constructor argument `KFUPM-43240dc0`.
4. Record the contract address below and update the frontend configuration.
5. Open the frontend pages in a browser with MetaMask connected.

## Deployment

- Network: Sepolia
- Contract address: _to be added after deployment_
- Institution wallet: _to be added_
- Deployment transaction: _to be added_

## Security Notes

Secrets (seed phrases, private keys) are never stored in this repository. The `.gitignore` excludes `.env`, keys, and wallet files.