## Bonus features

### i) QR code verification
- After a credential is issued, the Issuer page shows a QR code and a "Download QR (PNG)" button.
- The Holder page turns the holder's JSON file into the same QR code.
- The QR holds only `kind`, `institution`, `contract`, `credentialID` and `signature`. No personal data.
- The Verifier page scans it with the camera ("Scan QR with camera") or from an image ("Upload QR image"), rejects QR codes for any other contract, fills the credential ID, and uses the signature for the institution-signature check.
- The verifier also checks that the signature file or QR belongs to the credential ID being verified.

### ii) Verification fee (`contracts/VerificationFee.sol`)
- A separate contract next to `CredentialRegistry`, which is unchanged.
- `requestVerification(credentialID, presentedHash)` is payable and needs exactly `fee()`. It calls `verifyCredential` on the registry and emits `VerificationRequested(requestId, verifier, credentialID, presentedHash, exists, isValid, hashMatches, feePaid)` as an on-chain receipt.
- Fees stay in the contract (pull payment). `withdrawFees()` and `setFee()` are restricted to the registry's `institution()`.
- Deployment: Remix, Sepolia, institution wallet. Constructor `registryAddress` = `0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`, `initialFee` = `100000000000000` (0.0001 SepoliaETH). Then set `FEE_CONTRACT_ADDRESS` in `frontend/index.html`.
- Fee contract address: `0xE384f4a074D2D815CEb2D23221F5A35E47C8e494`
- Deployment transaction: `[fill in: creation transaction shown in Etherscan's "Contract Creator" field]`
- Source verification: Sourcify and Blockscout verified. Etherscan: `[pending]`

### Testing the bonus features
- `test/fee-contract-tests.js`: 15 checks on a local Hardhat chain (exact fee, receipts for authentic, tampered, unknown and revoked credentials, institution-only withdraw and setFee, fee accounting).
  Run: `npm i solc@0.8.24 ethers@6 hardhat@2`, start `npx hardhat node`, put both contracts in `contracts/`, then `node test/compile.js && node test/fee-contract-tests.js`.
- The frontend was tested end to end in Chrome against a local chain: 30 checks, including QR image scanning, paid verification, withdraw, revoke, and layout at 375 px phone width.