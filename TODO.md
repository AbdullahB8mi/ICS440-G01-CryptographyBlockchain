# TODO: ICS 440 Group G01

Current state: `CredentialRegistry` is deployed and verified on Sepolia (`0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`). The issuer and verifier pages in `frontend/index.html` have been tested end to end. Read the README first for the group parameters and transaction hashes.

## Done

- Contract written, deployed, and source verified
- Sample data in `data/sample_credentials.json`
- Frontend issuer and verifier pages, tested end to end (issue, verify AUTHENTIC, altered data, revoke, verify after revoke, unknown ID)
- Non-institution issue rejected by the contract (report scenario 6)
- Rejected MetaMask request handled

## Remaining

### Frontend (`frontend/index.html`)

- [ ] Wrong-network check: switch MetaMask to Ethereum Mainnet, click Connect MetaMask, confirm the wrong-network message, then switch back to Sepolia.
- [ ] Check the layout at phone width (375px in browser developer tools).
- [ ] Status badges: Active and Revoked currently appear as plain text. Styled badges need a small JavaScript change, which should be agreed first.

### Report (`docs/`, due December 10)

- [ ] Section 2 (System Architecture): add a diagram of the three roles and the flow.
- [ ] Section 6 (Frontend): describe the issuer and verifier pages, and add screenshots.
- [ ] Section 8, last bullet: describe the signature check. It's done off-chain, by the verifier page, using the holder's JSON file.
- [ ] Section 9 (Conclusion): what works, what was tested, and the limitations.
- [ ] Trim the body to 6 pages or fewer. It's currently 7. Check the page limit with Dr. Fakhri Alam Khan.
- [ ] Remove all yellow highlights and "[TO COMPLETE]" text before saving the PDF.
- [ ] Name the PDF `ICS440_202180530_202272600_202362930_ProjectReport.pdf`, confirm with Mr. Inam, and submit it through Gradescope by December 10.

### Demo (December 11)


## Known limitations (also in report Section 8)

- The salt is the public instCode, so a guessed credential can be checked against its hash.
- One institution wallet controls issuing and revoking.
- The signature covers only the hash, not the credential ID or holder address.
- Issue and revoke transactions sent through MetaMask appear on Etherscan as `Redeem Delegations`.
- The verifier uses a public RPC node. It receives the credential ID and hash, not the raw data.
- The downloaded JSON file is the only copy of the signature. If it's lost, that credential ID can't be reissued.