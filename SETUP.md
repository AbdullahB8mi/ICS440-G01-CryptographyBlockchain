# Setup Guide for Teammates

This guide explains how to get the project running on your computer, connect to the deployed contract, and start on your part. Read `README.md` for the group parameters and transaction history, and `TODO.md` for the open items.

## 1. What you need

- A computer with Git installed (`git --version` should print a version).
- Python 3 (only to run a small local web server). Check with `python --version`.
- A web browser with the MetaMask extension installed (Chrome, Edge, or Brave).
- An internet connection. The page loads ethers.js from a CDN and reads the contract from a public Sepolia node.

## 2. Get the code

1. Accept the collaborator invitation on GitHub. The repository is private.
2. Clone it:

   ```bash
   git clone https://github.com/AbdullahB8mi/ICS440-G01-CryptographyBlockchain.git
   cd ICS440-G01-CryptographyBlockchain
   ```

3. Check that you are on the main branch: `git status`.

## 3. Project layout

```
contracts/
  CredentialRegistry.sol    The deployed smart contract
  test/HashCheck.sol        Test contract used to verify instCode on-chain
frontend/
  index.html                Issuer and verifier pages (single file)
data/
  sample_credentials.json   Sample credential, salted hash, and altered test case
docs/
  build.js                  Builds the Word report
  ICS440_G01_ProjectReport_DRAFT.docx
README.md                   Group parameters, deployment, transaction hashes
TODO.md                     Open items and owners
SETUP.md                    This file
```

You do not need to deploy the contract again. It is already deployed and verified:

- Contract address: `0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5`
- Network: Sepolia (chain ID 11155111)
- Source code: https://sepolia.etherscan.io/address/0x05F8D2d2548C1Afd99C4cC1635ddb43A1e1346f5#code
- Institution wallet (the only account that can issue or revoke): `0x4D11F7dE4B5c9005a3826d39bebC048879BA3eDB`

## 4. Set up MetaMask

1. Install MetaMask and create your own wallet. Keep your seed phrase private.
2. Turn on test networks: Settings, Advanced, Show test networks.
3. Switch to the **Sepolia** network.
4. Get free test ETH from a Sepolia faucet. You need this only if you plan to send transactions.

To issue or revoke a credential, you need the institution wallet in MetaMask. **Ask the project lead for access through a private channel.** Never post a private key or seed phrase in the repository, in chat, or in a commit message. To add the institution account, use MetaMask's "Import account" option, then switch to it when you test the issuer page.

## 5. Run the frontend

The frontend is a single file, `frontend/index.html`. From the project folder, run:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000/frontend/index.html in your browser.

You can also double-click `frontend/index.html`, but a local server is more reliable.

- **Verifier card:** works without MetaMask. Enter a credential ID and the data or the JSON file, then check the result.
- **Issuer card:** click Connect MetaMask, using the institution account on Sepolia. The page shows "Connected as the institution" when the account matches. The Issuer card cannot issue or revoke from any other account.

## 6. Check that everything works

Run these tests once before you start, so you know the setup is correct:

1. Verifier: enter `ICS440-G01-IS-0001`, with the data `Sample Student|Information Systems|2026-06-30|3.50`. This credential was issued and then revoked during testing, so the page should report it as revoked and NOT AUTHENTIC.
2. Verifier: enter `ICS440-G01-IS-0003` with the JSON file downloaded when it was issued (ask the project lead for a copy if you don't have it). It should also report revoked. Compare the results with the test table in the README.
3. Verifier: enter a credential ID that does not exist. It should show no record.
4. Issuer (optional, institution account only): click Connect MetaMask and check that the message says "Connected as the institution". Do not issue new credentials without agreeing with the group first.

If the page shows "Wrong network", switch MetaMask to Sepolia, reload the page, and click Connect again.

## 7. Git workflow

- Pull the latest changes before you start: `git pull`.
- Create a branch for your work, for example `git checkout -b ali-verifier`. Your branch name should describe your task.
- Commit only the files you changed: `git add <file>`, then `git commit -m "Short description"`.
- Before each commit, check that you are not adding secrets: `git status` and `git diff --staged`.
- Push your branch: `git push -u origin your-branch-name`. Then open a pull request into `main` so the group can review it.
- Do not commit screenshots to the repository. Screenshots go only in the report.
- Do not commit the Word or PDF report in its final form until the group has agreed on it.

## 8. Who does what

| Person | Task | Where |
|---|---|---|
| Abdullah | Contract, deployment, on-chain tests, sample data, report Sections 3, 4, 5, 7, 9, final assembly, demo coordination | Done, plus final review |
| Mohammed | Issuer card: wrong-network check, phone-width check at 375px; Section 6 issuer description and screenshots | `frontend/index.html`, `docs/` |
| Ali | Verifier card: check the phone-width layout; Section 2 architecture diagram; Section 6 verifier screenshots | `frontend/index.html`, `docs/` |

All three: rehearse the demo on December 11 (connect, issue, download the JSON, verify AUTHENTIC, check altered data, revoke, verify after revoke, unknown ID, rejected request, non-institution account). Have Etherscan (contract page, Read Contract) and Remix open.

## 9. Things to agree on before changing them

- Styled Active and Revoked badges on the verifier page. This needs a JavaScript change, so ask the group first.
- Any change to the contract. The contract is already deployed, so a change means a new deployment and a new address. Ask first.
- The report page count. It is currently 8 body pages, over the 6-page limit. Confirm with the instructor before trimming.
- The PDF filename, `ICS440_202180530_202272600_202362930_ProjectReport.pdf`. Confirm with Mr. Inam.

## 10. Known limitations

- The salt is the public instCode, so a guessed credential can be checked against its hash.
- One institution wallet controls issuing and revoking.
- The signature covers only the hash, not the credential ID or holder address.
- Transactions sent through MetaMask appear on Etherscan as "Redeem Delegations".
- The JSON file downloaded by the issuer is the only copy of the signature. If it is lost, the signature cannot be checked again.