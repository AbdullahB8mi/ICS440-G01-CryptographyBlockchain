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
- [x] Credential issued, verified, revoked, and re-verified on Sepolia
- [ ] Sample dataset with Information Systems credentials (`data/sample_credentials.json`)
- [ ] Non-institution issue test (report scenario 6)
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
docs/               Report drafts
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
- Verified source: https://sepolia.etherscan.io/address/0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5#code
- Institution wallet: `0x4D11F7dE4B5c9005a3826d39bebC048879BA3eDB`
- Constructor argument: `KFUPM-43240dc0`
- Deployment transaction: `0x4bc85dda0f2a4718c9735e2392609c8f154008edf0c758cabe293a1f7a43b0e2`

## Test Transactions (Sepolia)

| Action | Transaction hash |
|---|---|
| Issue `ICS440-G01-IS-0001` | `0x4850af1a2b3fc54b314baf0358699558e20fdfc322f29553d46f94b3f01c39b5` |
| Revoke `ICS440-G01-IS-0001` | `0xb6e08924d61f17669bed2eaa3021eef2c353632b2387fa1c553c542c1925ba38` |

The issue and revoke transactions were sent through MetaMask's EIP-7702 delegation feature, so Etherscan lists the method as `Redeem Delegations`. The decoded input contains the contract call, and the Logs tab shows `CredentialIssued` and `CredentialRevoked`.

## Security Notes

Secrets (seed phrases, private keys) are never stored in this repository. The `.gitignore` excludes `.env`, keys, and wallet files.