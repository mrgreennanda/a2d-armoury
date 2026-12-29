# Soldier's Vault
An A2D Armoury project for A2D Soldiers.

Track cash, investments and debts in rupees from 2026 through 2030. Review spending to free up cash for three priorities in order — paying down high-interest debt, building emergency savings and insurance protection, then working toward financial independence.

**[Make a private copy](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/copy)** · [View the blank template](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/edit) · [Fictional statements](samples/) · [Apps Script](src/Code.gs)

Use desktop Google Sheets. New copies include the tracker script. No manual code installation is needed for a fresh copy. Keep your copy restricted to yourself, including its parent folder. Share this guide or the blank template only. Hidden tabs contain financial data.

## Start with one Google account

1. On desktop, open Chrome’s **⋮ → New Incognito Window** with **Ctrl + Shift + N** on Windows or Linux, or **⌘ + Shift + N** on Mac. Incognito windows share a session. If another Google account is already signed in there, finish any work and close all Incognito windows before starting again.
2. In Incognito, sign in only to the Google account that will own the tracker. Copy the template link into that same window. **Already have a copy?** Open it from Drive and follow [Guided updates](#guided-updates).
3. [Open the template](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/edit), check your account and choose **File → Make a copy** in your own Drive. You can also [make a private copy directly](https://docs.google.com/spreadsheets/d/1sJF9XNSa9iUd4M-77fLnP1Ob4r0bbseMFREj_msBN_c/copy). Keep the attached script. You can inspect it under **Extensions → Apps Script**.
4. Wait for **Finance** in your new copy. Reload once if needed. Choose **Finance → First-time setup**. To compare the installed version with the latest release, choose **Finance → Check for updates**. If that command is missing after reloading, see [Older copies](#older-copies).
5. Review Google’s consent screen. Incognito does not remove Google’s authorization requirements or guarantee verification. Your copied script may appear as **India Net Worth Tracker**. Check the developer account, code and permissions for spreadsheets where installed and dialog content. If Google blocks access or you see an unfamiliar account or unexpected permissions, stop. Never share credentials or sign-in links.

### If Google asks about access

- **Wrong account or a sign-in loop.** Open the same private copy in a single-account Incognito session. Check the profile icon in Sheets. You do not need to import your data again.
- **Google hasn’t verified this app.** A copied project can show the owner of your copy as its developer. Check that identity and review the code against the stable release. The script uses `@OnlyCurrentDoc` and shows dialogs in Sheets. Stop if you see requests for Gmail, access to all Drive files, or permissions to edit other script projects. If you are unsure, choose **Back to safety**. Incognito cannot verify an app.
- **This app is blocked.** Stop. Never disable Google protections. A managed account may require help from its administrator. If dialogs are blocked, the **Import** steps below can still work for statements. They do not authorize guided updates. For code-only updates, follow [Older copies](#older-copies) on a backed-up private copy, then compare your records manually. Do not rerun setup.
- **Check unavailable** after the dialog opens means release lookup failed. Close it and retry on a reliable connection. If you already prepared an update, return to the same workbook and use the saved checkpoint. Never install code from an unknown source.

[Google’s OAuth verification guidance](https://developers.google.com/apps-script/guides/client-verification). Never lower account protections. [Google explains the multi-login limitation](https://developers.google.com/apps-script/guides/support/troubleshooting#issues_with_multiple_google_accounts).

## Guided updates

**Already have data?** Stay in your existing private workbook. Make a restricted backup with **File → Make a copy**. Keep the original and backup clearly labelled. Pause edits and imports during the update.

- **No Check for updates menu yet?** Follow [Older copies](#older-copies) once. Older scripts cannot take a checkpoint. Compare your balances and saved matches against your backup after this first install. Skip first-time setup.
- **Already on v1.1.0 or later?** Open **Finance → Check for updates**. Review the version and release notes. Confirm your backup, then choose **Prepare update**. The tracker saves a comparison for every tab. Choose **Copy updated code**, close the dialog and replace only Code.gs in **Extensions → Apps Script**. Save and reload the original workbook.
- Open **Finance → Check for updates** again. Wait for verification before entering data. If interrupted, reopen the same menu to resume. Cancel only before replacing the code. If any tab differs, stop and compare it with your backup. Correct unintended changes and retry verification. Keep both copies until you are satisfied.

The dialog requests public releases and tagged code from GitHub in your browser. No statements or account information are sent. If GitHub is unavailable, try later or [inspect published releases](https://github.com/mrgreennanda/a2d-armoury/releases). Updates are manual and code-only. The comparison covers saved values and formulas, excluding calculated results in formula cells, charts, formatting and local script edits. Preserve any custom code separately.

### Older copies

If your workbook predates guided updates, make a private backup first. From the [stable Soldier’s Vault releases](https://github.com/mrgreennanda/a2d-armoury/releases), open the latest stable Soldier’s Vault tag, then **soldiers-vault → src → Code.gs → Copy raw file**. In your private workbook open **Extensions → Apps Script**, review any local customisations, replace only **Code.gs**, save and reload Sheets. Compare your records with the backup. Keep existing data and skip setup if you already imported statements.

## First-time setup

1. For a practice run, use a separate copy and the January example below. For real data, start with another blank copy. Choose **Finance → First-time setup**. Pick the last completed month, January 2026 onwards or a custom completed period. One month is enough to start.
2. Choose **Family Leader** if you manage the household or live independently. Choose **Family Member** if you contribute to someone else's household. Enter the requested household and insurance details.
3. Download the samples from the dialog or **Finance → CSV samples & prompts**. Keep the exact headers and use dates in DD-MM-YYYY format, loan months in MM-YYYY and plain INR numbers without grouping commas. Keep IDs and nicknames stable. Do not upload passwords, PAN, Aadhaar or complete account numbers. Conversion prompts are optional. A third-party service receives whatever you give it. Redact first and check every total and estimate.
4. Add one complete bank CSV per bank account. Preserve transaction remarks. Hints are optional. For active loans include month-end balances and principal, interest and extra payments. For investments combine each broker's period funds statement and month-end holdings into the investment CSV. Include one closing cash row per broker per month, even when zero. Net broker funding is transfers in less withdrawals. A broker deposit is not a stock purchase.
5. Review each section as the files load. Loan IDs, types and the latest principal appear under **Loans**. In **Investments**, the CSV selects categories automatically. Expand each month’s categories to verify the holdings. Edit the full value before ownership. For example, a 50% share of ₹60,000 contributes ₹30,000. Broker cash appears separately and counts once. Monthly previews show uploaded holdings only. Review any carried holdings in the final summary.
6. Reconcile **Money lent and borrowed** below before selecting **Validate & review**. Confirm and save once. Use **Finance → Review bank matches** to return. In **Bank Statements** review column H (account) and I (behaviour where applicable). Check automatic suggestions too. Tick **K2** to refresh. Resolve outstanding matches before continuing. **K3** controls learning.
7. Open **Finance → Financial goals & protection**. Correct estimated essential expenses, confirm insurance, choose reserve and FIRE targets, and allocate savings and eligible FDs. Use **Plan** for budgets. The dashboard month selector is **K2 on Dashboard**, separate from the refresh checkbox.

## Enter assets manually

In **First-time setup** or **Monthly update**, open **Investments → Manual assets**. Tick **Vehicle**, **Property**, **Physical gold** or **Physical silver** to reveal its fields. Use Add for another item. Give each item a unique name and leave it out of the investment CSV. Skip that CSV if all holdings are manual.

- **Vehicles and property** — Enter purchase month, full price, ownership percentage and annual depreciation or appreciation rate. Use 0% for a flat estimate. An entered month-end value resets the estimate for future months.
- **Gold and silver** — Enter acquisition month, net weight in grams excluding stones, purity out of 1,000, ownership percentage and optional total cost. Manually enter the price per gram of pure metal for each applicable month. For example, 10 g at 916 purity and ₹10,000 per pure gram is worth ₹91,600. A 50% share contributes ₹45,800.
- **Monthly review** — Saved manual assets stay selected. Check the estimate or enter the new metal price. For a full sale, enter zero value for a vehicle or property, or zero grams for a metal. Record proceeds separately.

These instructions describe the current template and source on main. Older copies and tagged releases may show different controls.

## Check personal transfers before uploading

In **Finance → CSV samples & prompts** or the setup or monthly dialog, copy the bank prompt and attach the sample plus redacted statements to ChatGPT. Use stable nicknames. The review happens in ChatGPT before upload. You can also prepare the CSV yourself.

1. Check the proposed transfers by person and month. Correct individual rows, including family contributions, expenses and own transfers. A recurring UPI payment alone does not establish a loan.
2. Confirm earlier dues for setup or provide the previous closing balances for monthly updates. Use the same name for both directions so the tracker can show one running balance per person.
3. If a closing balance differs, review repayments, cash, other accounts and waived amounts. For example, ₹1,000 lent and ₹600 recovered leave ₹400 outstanding when opening dues were zero. If you report ₹0, explain the ₹400 difference before confirming the balance.
4. Keep the review table outside the upload. Retain every original transaction with uncertain hints blank. Use the optional personal prompt for confirmed closing balances only. Review unresolved items in the tracker before starting another month.

## Review lending, borrowing and reimbursements

**First-time setup** and **Monthly update** show the review inside **Money lent and borrowed** as soon as the bank CSV loads. Personal hints select the relevant boxes. Ambiguous transfers remain suggestions. Add people with no bank activity manually, or use the optional personal CSV. Finish adding bank accounts and files before correcting balances. Changing the period, bank details or personal CSV restarts the review. Replacing the investment CSV resets its corrections. Use the GitHub script in your private copy. The Import tab still uses the previous workflow.

1. Check who the bank statements suggest. Verify names before combining transfers. Add anyone missing.
2. Confirm who owed money at the start and how much. Use zero if you were settled. For monthly updates, check the amount carried forward.
3. Match each transfer to the right person. Exclude unrelated payments or choose **Review later** if unsure. Keep interest separate.
4. Check who owes money at month-end. For example, if you owed someone ₹1,000 and paid them ₹1,200, they now owe you ₹200. If the result differs from your records, check the matches and missing transactions, then explain any confirmed difference before saving.
5. Choose **Validate & review**, check the totals and confirm the save. Resolve deferred matches in Bank Statements before the next import. If you go back to the original form, review your choices again.

In **Bank Statements**, check the status in **J** and the next step in **K**.

- **Review** means a match needs attention. If a hint such as `REIM:Demo Office` names an unknown account, the import can continue. Add the account in **Finance → Manage Accounts** or choose the right account in **H**.
- **Check balance** keeps your matches and shows the discrepancy in **K**. For example, if you lent ₹1,000 with no previous balance and entered ₹0 outstanding, check for a missing repayment or an incorrect match. If the full ₹1,000 is still owed, correct the closing principal in **Manage Accounts**. Record interest separately.

Tick **K2** after corrections. You can refresh provisional reports while reviewing. Resolve outstanding checks before importing the next month.

## Monthly update

Open the **same private copy** and select **Finance → Monthly update**. Import the next completed month in sequence. Check each opening balance against the previous close. Confirm idle accounts, update holdings and review any estimated loan figures against lender statements. Validate, save once, review matches and refresh. Check both months using the dashboard selector. If interrupted, check the last saved month and statement rows before retrying.

### Monthly review and missed accounts in v1.5.0

Open **Finance → Monthly review** after matching. Compare FIRE savings, loan balances and interest, emergency savings and health and term cover with the previous month. Check estimates against your statements. Missing history may limit the comparison.

If you missed a holding or loan, select its transaction in **Bank Statements** and choose **Finance → Manage investments** or **Manage loans**. Check the account, month and statement details before saving. Refresh your reports after matching.

## If the dialog is blocked

Use **Import** in your copy if spreadsheet scripts are allowed. Enter your name in B3, role in D3 and bank nickname in F3. Paste each CSV including its header below the previous one from A10 as values. One CSV line per row in column A or separate columns work. For several banks add a BANK:Nickname row before each bank header. Avoid formulas. Tick **B5** for Preview, wait for the summary in A7, check it, then tick **D5** to save. Watch A7 for success or an error. Match transactions and refresh as above. Repeat with the next month. This path still needs the bound edit trigger. If your administrator disables scripts, contact them.

## Practice with fictional data

Use a separate test copy. Download the raw [bank](samples/bank.csv), [loan](samples/loan.csv), [investment](samples/investments.csv) and [personal](samples/personal.csv) files. For **January 2026** use Demo, Family Leader, salary, one account called Demo Bank, one home loan and Mutual Funds. Include both personal balance types. The SIP is direct. Broker funding is zero. Expect 10 transactions, ₹49,040 bank cash, ₹3,000 broker cash, ₹17,93,240 home principal, ₹3,000 owed to you and ₹3,000 owed by you.

For **February 2026**, paste this entire block as values into Import A10 in the same copy. Alternatively save the four sections as separate CSVs and use Monthly update.

~~~csv
Date,Transaction Remarks,Debit,Credit,Balance,Hint
01-02-2026,NEFT Salary,,50000,99040,SAL
05-02-2026,ECS Home,18760,,80280,EMI:HOME
07-02-2026,Index fund SIP,5000,,75280,INV:MF
09-02-2026,DMART,1500,,73780,GRO
Month,Loan ID,Loan Name,Loan Type,Lender,Start Date,Original Principal,Opening Principal,Interest Rate,EMI Paid,Principal Paid,Interest Paid,Prepayment,Other Charges,Closing Principal,Remaining Tenure
02-2026,HOME01,Home loan,Home loan,HDFC,05-01-2024,2000000,1793240,8,18760,6805.07,11954.93,0,0,1786434.93,152
Valuation Date,Asset ID,Asset Category,Account Name,Holding Name,Instrument ID,Quantity,Unit,Invested Cost,Current Value,Ownership Percentage,Linked Loan ID,Net Broker Funding
28-02-2026,MF01,Mutual Funds,Groww,Index fund,,165,Units,55000,61000,100,,
28-02-2026,CASH01,Uninvested Money/Broker Balance,Groww,Broker cash,,,,,3000,100,,0
Balance Date,Type,Name,Closing Balance
28-02-2026,Receivable,Arjun,3000
28-02-2026,Payable,Meera,3000
~~~

Expect four new transactions, ₹73,780 bank cash, ₹17,86,434.93 home principal, ₹61,000 mutual funds and ₹3,000 broker cash. January should still be selectable. Both months were tested via the Import tab. Google consent for dialogs depends on your account.

## How the dashboard chooses a priority

The selected month's balances drive the focus. A positive tracked debt with no income, debt of at least three months of income, EMIs of at least 25% of income or a qualifying high-interest loan puts repayment first. Otherwise the focus is emergency savings and insurance until the reserve target is met, health is covered and term cover is confirmed or marked not needed. FIRE follows. These are display rules. Check incomplete matches and refine goals yourself.

Expenses, net worth and subscriptions stay accessible. Loan tools start at row 71. Try a one-time amount in L73 and an expected CAGR in A85. Both strategies use the same time horizon. Projections are illustrative and exclude taxes and fees. The subscription calculator does not cancel services.

## Developers

### Template publisher setup for maintainers

New users can skip this section. The [template workflow](https://github.com/mrgreennanda/a2d-armoury/actions/workflows/vault-template.yml) tests stable Soldier’s Vault releases and syncs the newest passing target when Google access is configured. Keep drafts and prereleases for testing. Publish a stable tag on main only after reviewing the source. The workflow refuses downgrades, unexpected spreadsheet IDs and same-version changes.

1. Create a GitHub environment named `vault-template` under **Settings → Environments**. Restrict deployments to main and trusted Soldier’s Vault release tags. Protect publishing access and review workflow changes before merging.
2. Prefer a dedicated Google deployment account with editor access only to the blank template. Enable the Apps Script API in its Google Cloud project and allow Apps Script API access in [Apps Script settings](https://script.google.com/home/usersettings). See [Google’s setup instructions](https://developers.google.com/apps-script/api/how-tos/enable).
3. Use a trusted Google OAuth client with offline access and only the `https://www.googleapis.com/auth/script.projects` scope. This permission can edit all script projects accessible to that identity. Keep tokens private and check your OAuth client’s publishing status and token expiry.
4. In that GitHub environment, set `VAULT_SCRIPT_ID` from **Extensions → Apps Script → Project Settings** on the public template, plus `VAULT_CLIENT_ID`, `VAULT_CLIENT_SECRET` and `VAULT_REFRESH_TOKEN`. Never put credentials into a spreadsheet, source, issue or chat.
5. Run the workflow on main with **verify_only** checked for the regression suite. Then run with it unchecked and confirm the **sync** job verifies the installed release. Matching code is left untouched. If Google denies access, fix the deployment identity and rerun. If a release is created by another Action using its default token, explicitly dispatch the publisher on main too.
6. Until sync succeeds, use the manual release checklist. An Actions failure does not retract a published tag. The workflow updates the public template only. It never updates existing users’ copies.

### Release checklist

For each stable Soldier’s Vault release, run the tests, publish a matching version tag and sync the exact tagged Code.gs to the linked blank template. Preserve the manifest, other project files, workbook and reader-only sharing. Reopen the project, compare source with the tag and make a private copy using the GitHub link. Check the copied script, Finance menu, setup and monthly previews, tabs and formulas. Record any blocked tests. A GitHub tag alone does not update the template or existing private copies.

The linked sheet contains the layout, formulas and charts. Code.gs alone does not build a workbook. Existing copies do not automatically receive template or GitHub changes. Back up your copy before migrating. Never post private statements or spreadsheet links in issues.

Run `node tests/check.js` from this directory with Node.js 22 or newer. This local check exercises the CSV parser and financial validation with simulated Apps Script utilities. It does not exercise OAuth or the Google Sheets UI.

Keep personal data out of issues, screenshots and commits. Editors of a shared test sheet can see imported records. Use a private copy for your own finances. Using a conversion prompt in another service sends that service the information you provide.

## Licence

Soldier's Vault is the first project in [A2D Armoury](../README.md). Its source, tests and fictional samples are released under the [MIT licence](../LICENSE). The spreadsheet template is linked separately and is not distributed under this licence.
