# Soldier's Vault
An A2D Armoury project for A2D Soldiers.

Track cash, investments and debts in rupees from 2026 through 2030. Review spending to free up cash for three priorities in order — paying down high-interest debt, building emergency savings and insurance protection, then working toward financial independence.

## Set up in Chrome Incognito

Use one Google account for both **First-time setup** and **Monthly update**. Both dialogs passed our test in Incognito after validation failed in a browser session with several accounts signed in. A dedicated single-account browser profile is another option. [Google explains the multi-login limitation](https://developers.google.com/apps-script/guides/support/troubleshooting#issues_with_multiple_google_accounts).

1. On desktop, open Chrome’s **⋮ → New Incognito Window** with **Ctrl + Shift + N** on Windows or Linux, or **⌘ + Shift + N** on Mac. Incognito windows share a session. If another Google account is already signed in there, finish any work and close all Incognito windows before starting again.
2. In Incognito, sign in only to the Google account that will own the tracker. Copy the template link into that same window. **Already have a copy?** Open it from Drive and skip directly to the Finance menu.
3. [Open the template](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/edit), check your account and choose **File → Make a copy** in your own Drive. You can also [make a private copy directly](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/copy). Keep the attached script. You can inspect it under **Extensions → Apps Script**.
4. Wait for **Finance → First-time setup**. Reload your copy once if the menu is missing. This route needs no Marketplace installation or access to our development project.
5. Review Google’s consent screen. Incognito does not remove Google’s authorization requirements or guarantee verification. Your copied script may appear as **India Net Worth Tracker**. Check the developer account, code and permissions for spreadsheets where installed and dialog content. If Google blocks access or you see an unfamiliar account or unexpected permissions, stop. Never share credentials or sign-in links.
6. Try [fictional statements](samples/) first. Choose the matching statement month, upload the CSVs in the dialog, verify the balances and save. Review unmatched entries in **Bank Statements** and tick **K2** to refresh.

### Monthly update in Incognito

1. Open a fresh Incognito session as above and sign in only to the account that owns your copy. If that session is still open, keep using it.
2. Open **your existing tracker** from Drive and choose **Finance → Monthly update**. Check that the dialog shows the next completed month and the same bank nicknames.
3. Upload the new statements and select **Validate & review**. Check that each opening balance matches the previous closing balance. Confirm the totals, save and review any pending matches. Verify that the dashboard shows the new month and the year sheet retains the previous month.

### If validation fails

If you see `PERMISSION_DENIED` while reading storage, reopen the same copy in a fresh Incognito session signed in only to its owner account. Check for an existing save before retrying. If the problem persists, report the step and redacted error message. Keep real statements private. The Import tab remains available as a fallback.

## Developer-only Editor add-on experiment

The steps below apply only to the unpublished standalone version in [src/Code.gs](src/Code.gs). Keep the bound Finance script intact in your personal tracker.

1. Make a separate test copy. Use only fictional data. In that copy, remove the old bound script from Extensions → Apps Script to prevent duplicate menus and edit triggers.
2. Create a standalone Apps Script project called Soldier's Vault. Paste [src/Code.gs](src/Code.gs) into Code.gs and save. The code includes the dialogs, conversion prompts and matching rules.
3. Follow [Google's Editor add-on test guide](https://developers.google.com/workspace/add-ons/how-tos/testing-editor-addons). In Deploy → Test deployments, choose Editor add-on, Latest code and Enabled in current document. Select the test spreadsheet, save and execute. Use the generated test link. The project's OAuth audience must allow the tester.
4. Open Extensions → Soldier's Vault → First-time setup. Select January 2026, Family Leader, salary, one bank and one home loan. Use the four files in [samples](samples/). Select Mutual Funds and Uninvested Money/Broker Balance. Enable both personal balance options and use the personal CSV once.
5. Verify 10 transactions, ₹49,040 closing bank balance, ₹3,000 broker cash, ₹3,000 receivable and ₹3,000 personal borrowing. The ₹5,000 SIP is a direct investment. The sample assumes no new broker funding.
6. Check matches in Bank Statements columns H and I. Review suggestions before confirming. Tick K2 to refresh and finish matching before opening Monthly update.

## Development

Run `node tests/check.js` from this directory with Node.js 22 or newer. This local check exercises the CSV parser and financial validation with simulated Apps Script utilities. It does not exercise OAuth or the Google Sheets UI.

Keep personal data out of issues, screenshots and commits. Editors of a shared test sheet can see imported records. Use a private copy for your own finances. Using a conversion prompt in another service sends that service the information you provide.

## Licence

Soldier's Vault is the first project in [A2D Armoury](../README.md). Its source, tests and fictional samples are released under the [MIT licence](../LICENSE). The spreadsheet template is linked separately and is not distributed under this licence.
