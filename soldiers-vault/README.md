# Soldier's Vault
An A2D Armoury project for A2D Soldiers.

Track cash, investments and debts in rupees from 2026 through 2030. Review spending to free up cash for three priorities in order — paying down high-interest debt, building emergency savings and insurance protection, then working toward financial independence.

## Try the tracker

[View the team template](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/edit) · [Make a private copy](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/copy)

The template contains the earlier bound Finance menu. Google blocked authorization in our fresh-copy test. The standalone Editor add-on in this source package is a development version. Copying the spreadsheet does not install it. No public Marketplace installation is available. If Google blocks access, stop and report the exact message without personal information.

## Test the standalone version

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
