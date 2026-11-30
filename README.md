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
- [x] Contract deployed to Sepolia
- [ ] Credential issued, verified, revoked, and re-verified on Sepolia
- [ ] Sample dataset with Information Systems credentials
- [ ] Frontend (issuer and verifier pages)
- [ ] Demo tested (issue, revoke, verify)
- [ ] Report

## Repository Layout

```
contracts/          Solidity contracts
  CredentialRegistry.sol   Main contract
  test/HashCheck.sol       Test contract that verifies the instCode on-chain
frontend/           Issuer and verifier web pages
data/               Sample credential data
docs/               Report drafts and screenshots
```

## Setup

1. Install MetaMask and switch to the Sepolia test network.
2. Fund the institution wallet with Sepolia ETH from a faucet.
3. Deploy `contracts/CredentialRegistry.sol` from Remix with the constructor argument `KFUPM-43240dc0`, using the institution wallet.
4. Record the contract address below and update the frontend configuration.
5. Open the frontend pages in a browser with MetaMask connected.

## Deployment

- Network: Sepolia
- Contract name: CredentialRegistry
- Contract address: `0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`
- Institution wallet: `0x4d11F7dE4B5c9005a3826d39bebC048879BA3eDB`
- Constructor argument: `KFUPM-43240dc0`
- Deployment transaction: _add the hash from Remix's Transaction History_

## Security Notes

Secrets (seed phrases, private keys) are never stored in this repository. The `.gitignore` excludes `.env`, keys, and wallet files.