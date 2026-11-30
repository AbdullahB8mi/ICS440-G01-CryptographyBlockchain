# TODO: ICS 440 Group G01

Current state: the contract `CredentialRegistry` is deployed and verified on Sepolia (`0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`). One credential has been issued, verified, and revoked. The sample data is in `data/sample_credentials.json`.

Read the README first for the group parameters and transaction hashes.

## Frontend (`frontend/`)

- [ ] Issuer page: connect MetaMask, issue a credential, and revoke one. Only the institution wallet should be able to do this.
- [ ] Verifier page: look up a credential ID and show `exists`, `isValid`, `hashMatches`, and the status from `getCredentialDetails`.
- [ ] Show a clear result only when `exists`, `isValid`, and `hashMatches` are all true. Map status `0` to Active and `1` to Revoked.
- [ ] Set the contract address and ABI in one config file.

## Non-institution test (report scenario 6)

- [ ] Create a second MetaMask account on Sepolia, fund it from the faucet, and try `issueCredential` from it.
- [ ] Expect the transaction to fail. Record the error and the transaction hash, if one was created.
- [ ] Send the result to the person writing the report.


## Report (`docs/`, due December 10)

The report is in Word. Yellow highlights mark the sections still to be written.

- [ ] Section 2 (System Architecture): add a diagram of the three roles and the flow.
- [ ] Section 6 (Frontend): describe the issuer and verifier pages, and add screenshots once built.
- [ ] Section 7, scenario 6: add the result of the non-institution test.
- [ ] Section 8, last bullet: describe how the signature is verified. The contract does not check the signature on-chain.
- [ ] Section 9 (Conclusion): summarize what works, what was tested, and the limitations.
- [ ] Trim the body to 6 pages or fewer.
- [ ] Remove all yellow highlights and "[TO COMPLETE]" text before saving the PDF.
- [ ] Name the PDF `ICS440_202180530_202272600_202362930_ProjectReport.pdf` and submit it through Gradescope by December 10.

## Demo (December 11)

## Known limitations

- The salt is the public instCode, so a guessed credential can be checked against its hash.
- One institution wallet controls issuing and revoking.
- Issue and revoke transactions are listed on Etherscan as `Redeem Delegations` because MetaMask routed them through EIP-7702.