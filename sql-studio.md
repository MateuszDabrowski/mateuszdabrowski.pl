# SQL Studio - Better Query Studio Alternative for Marketing Cloud

> The free, open-source SQL editor for Marketing Cloud Engagement, and an alternative to Query Studio 2 that runs inside your own account. Write, run, save and document SQL, with no result ever leaving it.

Source: https://mateuszdabrowski.pl/sql-studio/  
Author: Mateusz Dąbrowski  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

![SQL Studio logo](https://mateuszdabrowski.pl/img/apps/diagramforce-icon.webp)

Understand, test and document every query in your account

SQL Studio is a free, open-source SQL editor for Marketing Cloud Engagement (MCE) that runs inside your own account as a Cloud Page App. Your admin deploys it once for all your Business Units, and everyone signs in with their own MCE login and permissions.

[Deploy SQL Studio](https://mateuszdabrowski.pl/sql-studio/#install)
[View on GitHub](https://github.com/MateuszDabrowski/sqlstudio)

Free and open source.

Runs inside Marketing Cloud Engagement, in your own account.

Version 1.5 (15 Nov 2026).

![SQL Studio in Marketing Cloud Engagement, running the email sends debugging query from my SQL snippets, with its results below and the Data Views, Data Extensions and Snippets on the right](https://mateuszdabrowski.pl/img/apps/sql-studio/hero.webp)

Understand
Rest the pointer on a JOIN or a date condition to see the rows or dates it keeps, or on a function for notes from my articles and Salesforce's and Microsoft's documentation.

Test
Run four queries at once, with lint that flags what MCE would refuse and fixes most of it in one click.

Document
Turn a query into a page for Confluence, Jira or Markdown, or open it in Diagramforce as a data model or a field lineage.

## Why SQL Studio

Query Studio was the fast, easy way to write and test SQL in MCE (Marketing Cloud Engagement, formerly Salesforce Marketing Cloud). When it was removed from AgentExchange, I built SQL Studio to replace it, and to fix the gaps my SQL articles point out - from valid SQL that Query Studio refused to [error messages that are hard to debug](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/). Salesforce Labs has since published a successor ([compared below](https://mateuszdabrowski.pl/sql-studio/#sql-studio-or-query-studio-2)), and I still believe SQL Studio is the better pick for many teams. It sends your SQL to MCE exactly as you wrote it and runs it as a real Query Activity. **A query that works in SQL Studio works in Automation Studio**. Its lint and its diagrams of joins and dates show you what MCE will refuse and which rows your query keeps, before you run anything.

A good fit if you

- write SQL in MCE every week, for automations, audiences or a quick check on a Data View
- want a tool your security team can read before you deploy it, with nothing to add to the login allowlist and no result leaving your account
- want your team's SQL shared as snippets, and documented for the next person who opens it

Look elsewhere if you

- want an install of a few clicks that updates on its own (an admin deploys SQL Studio and pastes each release)

## What's inside

### Lint for the SQL that MCE refuses

Some SQL looks fine and still fails in MCE, sometimes only when an automation runs it. SQL Studio's lint flags it in the editor before you run anything, and every finding says in plain words what is wrong and how to fix it. Its rules come from 400 tests of MCE's SQL engine on a real account.

- Flags what MCE refuses to save or run, like a query that opens with a common table expression, tables separated by commas (MCE's "old style JOIN") or a window function in WHERE
- Catches a `--` line comment - MCE's save treats it as never closed (everything below it becomes part of the comment)
- Knows the date traps, from a BETWEEN with reversed bounds to a `GETDATE() AT TIME ZONE` that converts nothing
- Reports nothing for valid SQL that MCE runs, like GROUPING SETS, join hints and TABLESAMPLE

**Fix all** applies every safe fix at once. Run and Save stop on a lint error, and Save anyway takes you past it when you know better.

![A query with four lint errors: an apostrophe and a line comment in its first line, a column with no name and tables separated by commas. Each finding in the Status tab has its one-click fix, and Fix all applies all four](https://mateuszdabrowski.pl/img/apps/sql-studio/lint.webp)

### See what a JOIN returns

Rest the pointer on a JOIN, or on the FROM of a query that joins, and the hover draws a Venn of every table in that FROM. The areas the joins return are green. An area your WHERE removes is hatched in red, with a line that says why.

- Warns you when a WHERE turns a LEFT JOIN into an inner one - the usual reason a LEFT JOIN seems to lose rows
- Draws two or three tables as circles and four as ellipses, with a key that names the table behind each alias
- Keeps the keyword's documentation beside the drawing

![The hover of the last LEFT JOIN in a query of \_Sent, \_Job, \_Open and \_Subscribers: a Venn of its FROM, with the areas the joins return filled in green and the area the WHERE on \_Subscribers removes hatched in red, and the documentation of LEFT JOIN beside it](https://mateuszdabrowski.pl/img/apps/sql-studio/join-venn.webp)

### See which dates a condition keeps

Rest the pointer on a date function in a condition, like DATEADD, or on its BETWEEN or its date column, and the hover draws a timeline of the moments the condition accepts. The window is green, with a mark for now, and `DATEADD(DAY, -30, GETDATE())` reads as the last 30 days before the run.

- Gives the window in MCE server time and in your own time zone, and reads AT TIME ZONE too
- Warns that DATEDIFF counts midnights and not elapsed time, and that a date alone ends a window at midnight and leaves out the rest of that day
- Flags a window that matches no row, like one in the future or a BETWEEN with its bounds the wrong way round

![The hover of a BETWEEN over last week's whole days: a timeline of the window it keeps, relative to now, with its times in MCE server time and in the user's own time zone, under a warning that a date alone ends the window at midnight and leaves out the rest of the day](https://mateuszdabrowski.pl/img/apps/sql-studio/timeline.webp)

### Document a query, in text or in diagrams

A query that feeds an automation stays in your account long after you wrote it, and the next person who opens it wants to know what it reads and where its rows end up. **Document**, in the toolbar, turns it into a document with the Query Activity and its target, the SQL, each source with its fields, what each join returns and each date filter.

- Copies as rich text for Confluence or Jira, or as Markdown, or downloads a `.md` file
- Marks the columns that copy personal data, like an email address, and lists the lint findings of the moment
- Opens the query in [Diagramforce](https://mateuszdabrowski.pl/diagramforce/), my diagramming app, as a data model or as a lineage from each source field to the target
- Sends the document nowhere, and gives Diagramforce only names and expressions, never a row of your data

![The Document panel of a query of four Data Views: its title and description, then what each join returns, the date filter's window and the output columns with their types, and the buttons that open the query in Diagramforce as a data model or a lineage](https://mateuszdabrowski.pl/img/apps/sql-studio/document-panel.webp)

### Find any table and join it in one click

The sidebar lists the System Data Views and your Business Unit's Data Extensions, and finds any of them as you type, even in a Business Unit with thousands. Every table there has a **Join to the query** icon. Click it on `_Job` in a query on `_Sent`, and SQL Studio writes the whole join into your query (the `LEFT JOIN`, a free alias and the `ON` conditions).

- Join to the query knows the relationships between the System Data Views, a Data Extension's send relationship and the key fields two Data Extensions share
- Autocomplete suggests keywords, functions, tables and fields, and keeps what you type (`SELECT ID` and Enter stays `ID`)
- After `=` or inside `IN (...)`, it suggests the known values of fields like status codes and bounce categories
- Hover over a table or function to see what it does, with links to my [System Data Views](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/) reference, Salesforce's documentation and Microsoft's T-SQL reference

![A query on \_Sent whose \_Job join Join to the query wrote, with the pointer on the Join to the query icon of \_Open in the Data Views list of the sidebar](https://mateuszdabrowski.pl/img/apps/sql-studio/join.webp)

### Save results to a Data Extension

Results you want to keep (an audience to send to, or an extract for a colleague) go into a Data Extension with **Save to DE**. SQL Studio drafts a new one from your results, with a field for each column, and moves the rows with the tab's own Query Activity. There is no export and no import to do.

- A field you selected keeps its type and length, and a computed column gets the type its SQL gives, like a Number for COUNT
- You pick the folder, the retention and the relationship to Subscribers, and see how many API calls the save takes before you click Save
- Adds the rows to a Data Extension you already have with Append, Update or Overwrite, after checking that every required field has a column
- Overwrite asks first, with the number of rows it will replace

![The Save to DE dialog, with its choice of a new or an existing Data Extension at the top, drafted from a run's results with a field for each column, the retention and the send relationship to Subscribers](https://mateuszdabrowski.pl/img/apps/sql-studio/save-to-de.webp)

### Run a query and page through every row

Run creates a temporary Data Extension, runs your query into it and opens the results in a paged, sortable grid with a filter on every column. Dates sort as dates and numbers as numbers, and a date passed through a derived table or a function like LAG or MAX still shows as its field does. Export CSV downloads every row, across all pages. When a run fails, you see MCE's own error, followed by SQL Studio's explanation and fix wherever it recognises the error. Every run also shows the API calls it used, because they count against your [yearly API limit](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/licence-limits/).

### Four queries at once

Four query tabs sit above the editor. Each keeps its query, results and messages, and runs on a separate Query Activity. Start a long query in one tab and keep working in another. A tab shows a spinner while its query runs, then the row count and run time, or an error mark. Come back later, and your tabs return with their last results while their temporary Data Extensions exist.

### Snippets shared with your team

Save the SQL your team writes again and again as a snippet, like the filter that leaves out test sends. Everyone who uses SQL Studio in your Business Unit can insert it with a click, and a hover shows its SQL, who saved it and when. Only its author can rename or delete it in SQL Studio. However, the snippets live in a Data Extension in your account, and anyone with Data Extension access there can change them in Contact Builder.

### Save, open, history and Format

Save as turns your query into a Query Activity with the target and action you pick, after checking your columns against the target's fields. Open loads any saved Query Activity into a tab. History keeps your past runs with their SQL - in your browser, or in MCE across your devices when your admin turns it on. Format lays your query out by [my SQL style guide](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-style-guide/).

### A Claude plugin that checks SQL with the same rules

With the SQL Studio plugin, Claude checks the SQL it writes for you with SQL Studio's lint rules, applies the safe fixes and formats the result, before you paste it anywhere.

- Knows the System Data Views with their fields, my SQL style guide and the quirks I found on real MCE accounts
- Checks your columns against the target before a Query Activity runs, once you give it the fields of your Data Extensions
- Helps most with the [MCP Server for MCE](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html), where Claude saves and runs queries for you

To add it in the Claude app or on claude.ai, open Customize > Plugins > Add > Add marketplace, enter `MateuszDabrowski/claude` and add SQL Studio. [The marketplace](https://github.com/MateuszDabrowski/claude) always holds the latest release. In Claude Code, run `claude plugin marketplace add MateuszDabrowski/claude`, then `claude plugin install sql-studio@mateuszdabrowski`, and `claude plugin update sql-studio@mateuszdabrowski` to update it. You can also download the plugin file and add it with Add > Upload plugin.

Did you add the earlier SF MCE SQL skill? Remove it under Customize > Skills, and Claude will not have two copies.

[Download the SQL Studio plugin](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/plugin/sql-studio.plugin)
[See the plugin on GitHub](https://github.com/MateuszDabrowski/sqlstudio/tree/main/plugin)

### Nothing Reaches Me

SQL Studio has no account of its own and no server of mine. It runs on MCE's own servers as a Cloud Page and two Code Resources, and apart from shared snippets, everything it creates, changes or runs uses your own login and permissions. No result ever leaves your account. [Your data](https://mateuszdabrowski.pl/sql-studio/#your-data) below has the details.

### Free, Commercial Use Included

SQL Studio is free for any MCE account, your company's and your clients' included, under the European Union Public Licence 1.2 (EUPL 1.2). You can change it and share it, as long as a shared copy comes with its source code, keeps my credit and stays under the EUPL 1.2. The SQL Studio name and the MD logo are not part of the licence - a changed copy needs a name and logo of its own. Read the [full text](https://github.com/MateuszDabrowski/sqlstudio/blob/main/LICENSE) on GitHub, or the [plain-language summary](https://github.com/MateuszDabrowski/sqlstudio#licence) in the README.

## How it compares

Query Studio made a comeback on 9 October 2026, when Salesforce Labs put Query Studio 2 on AgentExchange. So which one should you install? Query Studio 2 is ready in a few clicks and updates on its own. SQL Studio needs your admin to deploy it and paste each release, and the rest of the table shows what you get for that effort.

|                        | SQL Studio                                                                                                                                                              | Query Studio 2                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Install                | By your admin, with the [deployment guide](https://mateuszdabrowski.pl/sql-studio/#deployment-guide)                                                                    | From AgentExchange, in a few clicks                              |
| Updates                | Your admin pastes each release                                                                                                                                          | Arrive on their own                                              |
| Where it runs          | Inside your MCE account                                                                                                                                                 | Outside your MCE account                                         |
| Login allowlist        | Nothing to add                                                                                                                                                          | Four IP addresses to add, if your account restricts logins by IP |
| Source code            | Open, under the EUPL 1.2                                                                                                                                                | Not published                                                    |
| Support                | From me, through GitHub and email                                                                                                                                       | Community boards, with no guaranteed support from Salesforce     |
| Query check            | [Lint](https://mateuszdabrowski.pl/sql-studio/#lint) that flags errors as you type, from 400 tests of MCE's SQL engine                                                  | Check Query, which also flags errors as you type                 |
| Join and date diagrams | A [Venn](https://mateuszdabrowski.pl/sql-studio/#join-venn) of each JOIN and a [timeline](https://mateuszdabrowski.pl/sql-studio/#date-timeline) of each date condition | No                                                               |
| Documenting a query    | [Document](https://mateuszdabrowski.pl/sql-studio/#document), as text or as Diagramforce diagrams                                                                       | No                                                               |
| Shared snippets        | Yes                                                                                                                                                                     | No                                                               |
| Claude plugin          | The [SQL Studio plugin](https://mateuszdabrowski.pl/sql-studio/#claude-skill), with the same lint and Format                                                            | No                                                               |

- **Pick SQL Studio** if you want the power and an admin can deploy it, or if your security team will not add Query Studio 2's four IP addresses to the login allowlist.
- **Pick Query Studio 2** if you want an install of a few clicks that you can then forget about.

## Recent releases

### SQL Studio 1.5, released 15 November 2026

Shows which rows a JOIN returns in a Venn and which dates a condition keeps on a timeline, and documents your query for you in rich text and Markdown. It also runs significantly faster across the board.

- Hover over a [JOIN](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) to see its Venn.
- Document turns your query into a write-up ready for Confluence, Jira or Markdown.
- To update, paste the new Frontend, Backend and Cloud Page.

### SQL Studio 1.4, released 16 October 2026

Opens your query in [Diagramforce](https://mateuszdabrowski.pl/diagramforce/) as a data model or as lineage, and its checks are tested on a real Marketing Cloud Engagement account.

- 24 new checks warn you about queries that would fail, before you run them.
- Saving a query with an error asks first, so an automation does not fail on it later.
- Only names and expressions from your query go to Diagramforce, never a row of your data.

### SQL Studio 1.3, released 13 October 2026

Saves into a Data Extension you already have, keeps several queries in one tab and catches more mistakes before you click Run.

- Save to DE can add to its rows, update them or replace them.
- Most of the new checks come with a one-click fix.
- Select one query in a tab, and Run runs only that one.

### SQL Studio 1.2, released 9 October 2026

Saves your results to a new Data Extension, writes a whole join for you and shares snippets with your team.

- Save to DE creates the Data Extension with your own login and moves the rows into it.
- Join to the query, in the sidebar, writes a table's whole join into your query.
- Snippets keep named pieces of SQL for everyone in your Business Unit.

### SQL Studio 1.1, released 5 October 2026

Works in child Business Units, shows your Data Extensions in their folders and suggests the joins you need.

- In a child Business Unit, the sidebar lists the parent's shared and synchronized Data Extensions.
- Data Extensions sit in the same folders as in Contact Builder.
- Hover over a Data Extension to see its description and what it sends by.

### SQL Studio 1.0, released 29 September 2026

SQL Studio is out, free and open source, and runs inside your own Marketing Cloud Engagement account.

- Four query tabs, each with its own results, kept in your browser.
- Validate uses Marketing Cloud Engagement's own check, so what passes here passes in Automation Studio.
- Export every row to CSV, or save the query as a Query Activity.

## Frequently asked questions

**Is SQL Studio a replacement for Query Studio?**

Yes. It does what Query Studio did - you write a query, run it into a temporary Data Extension and check the results right below your SQL. It also adds lint with one-click fixes, four query tabs, shared snippets and saving results to a Data Extension. If you are choosing between SQL Studio and Query Studio 2, [How it compares](https://mateuszdabrowski.pl/sql-studio/#sql-studio-or-query-studio-2) sets them side by side.

**Is SQL Studio free, also for client work?**

Yes, for any MCE account, your company's and your clients' included. It is open source under the EUPL 1.2, and there is no subscription.

**Does any of my data or SQL reach you?**

No. Your browser makes up to four kinds of request outside your MCE account: one for the code editor's files, one for a daily update check, one for the Claude plugin (the skill before 1.5.1) when you download it from the Help menu, and one for Diagramforce when you open one of Document's diagrams. None of them carries your query, your results or your login. Document's diagrams hand the query's table and field names and its expressions to Diagramforce inside your browser, once its tab has loaded, and Diagramforce has no server to send them to. [Your data](https://mateuszdabrowski.pl/sql-studio/#your-data) below says what each one sends.

**Which Marketing Cloud Engagement edition and permissions do I need?**

Enterprise 2.0 or Core edition, with Data Extension and Automation Studio permissions for every user. The "Data Extension | Manage Data Extension Retention" permission is recommended. With it, temporary Data Extensions expire on their own. Without it, each new run deletes the previous run's temporary Data Extension, and SQL Studio deletes your own leftovers older than six hours when you open it.

**Do I deploy SQL Studio in every Business Unit?**

No. Deploy it once, in the parent (Enterprise) Business Unit, and it serves every child Business Unit. Only there does SQL Studio list the parent's shared and synchronized Data Extensions, like the ones from Marketing Cloud Connect, with their fields for autocomplete. Installed in a child Business Unit, it sees only that Business Unit's own Data Extensions.

**Who can see my snippets?**

Everyone who uses SQL Studio in your Business Unit - sharing them is the point. In SQL Studio, only you can rename or delete your own. However, the snippets live in a Data Extension in the Business Unit that holds SQL Studio Backend, and anyone with Data Extension access there can read, change or delete them in Contact Builder. **Keep values you would not share out of a snippet's SQL.** If your team should not have snippets at all, your admin can turn them off with one line in the Backend's settings.

**Why does SQL Studio ask me to renew my session?**

Your SQL Studio session lasts about 20 minutes, like MCE's own access token, and SQL Studio renews it in the background while you work and on your first action after a break. If renewing fails, for example because you signed out of MCE, a Session expired dialog asks you to renew, and your query and results stay as they were. Why not a longer session? Because it would need a refresh token. SQL Studio keeps its tokens encrypted in its sign-in log, but someone who reads the client secret in the Backend could decrypt them, and a refresh token would stay usable for 30 days, against about 20 minutes for an access token.

**Why did SQL Studio turn blue after Cmd+A?**

Because the shortcut went to Marketing Cloud Engagement's own page. MCE's page has the keyboard focus right after you click its top bar (for example to switch Business Units). Cmd+A (Ctrl+A on Windows) then selects everything on it, and the browser highlights SQL Studio's whole frame along with it. SQL Studio cannot clear a selection that belongs to MCE's page, and MCE keeps it even as you move between its apps. To clear it, open the Business Unit menu and click the MID number of your current Business Unit, or reload the page. To avoid it, **move the pointer over SQL Studio before you press the shortcut**. SQL Studio takes the keyboard focus back as soon as the pointer is over it.

**How do I update to a new release?**

Replace all of SQL Studio Frontend with the new release's file - it has no settings. In SQL Studio Backend, and in the SQL Studio Landing Page when the release changed it (1.5.0 changed both), replace everything from the "APP CODE - replace from here on update" line down, then publish. Your settings sit above that line and stay as they are. [Update SQL Studio](https://mateuszdabrowski.pl/sql-studio/#updating) below has the steps.

**Can I deploy SQL Studio for a client under my own brand?**

Yes, as a changed copy. Installing it in a client's account counts as sharing it. The copy comes with its source code and stays under the EUPL 1.2. Give it your own name and logo, keep my credit in its copyright and licence notices, and say that it is changed, and when. An unchanged copy keeps the SQL Studio name and logo. Filling in the settings sections is not a change.

**Is SQL Studio a Salesforce product?**

No. It is my own project. It is not created, sponsored or endorsed by Salesforce, or otherwise affiliated with it.

**Does SQL Studio support \[feature X]?**

What SQL Studio does today is listed above. If the feature you need isn't there, write in - feature requests inform what ships next.

## Support

Need help, found a bug, or want to suggest a feature? Email **sqlstudio_feedback \[at] mateuszdabrowski.pl**.

> **Note: Reporting a bug**
>
> **Useful details to include:**
>
> - A short description of what happened, and what you expected instead.
> - The Frontend and Backend versions (Help → About SQL Studio).
> - Your Marketing Cloud Engagement edition, and whether you are in a parent or child Business Unit.
> - Your browser and its version.
> - The query text, if it is not sensitive, and the exact error message.
> - A screenshot, if relevant - with anything private cropped out.

## Deployment guide

SQL Studio is one Cloud Page, two Code Resources and an Installed Package, built on the pattern from my [Solve with Cloud Page Apps](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ssjs/snippets/sfmc-cloud-page-apps/) article. The release files are ready to paste - there is no external hosting and no build step. For the Data Extension fields, the troubleshooting table and every other detail, follow the [full guide on GitHub](https://github.com/MateuszDabrowski/sqlstudio/blob/main/docs/DEPLOYMENT.md).

First time
[Install SQL Studio](https://mateuszdabrowski.pl/sql-studio/#install)
Six steps in the parent Business Unit, from the release files to the first query.

New release
[Update SQL Studio](https://mateuszdabrowski.pl/sql-studio/#updating)
Three steps that replace the code and keep your settings.

### Install SQL Studio

What you need

- Marketing Cloud Engagement, Enterprise 2.0 or Core edition.
- An admin who can create Installed Packages, Code Resources and Cloud Pages.
- The parent (Enterprise) Business Unit to install it in. One deployment there serves every child BU, also when your team works in one child BU and the parent is an empty shell. Only there does SQL Studio list the parent's shared and synchronized Data Extensions, like the ones from Marketing Cloud Connect, with their fields for autocomplete.
- Data Extension and Automation Studio permissions for every SQL Studio user, ideally with "Data Extension | Manage Data Extension Retention". With the retention permission, temporary Data Extensions expire on their own. Without it, each new run deletes the previous run's temporary Data Extension, and SQL Studio deletes a user's own leftovers older than six hours when they open it.
- A desktop browser that can reach `cdn.jsdelivr.net`, and for Document `diagramforce.com` with pop-ups allowed. The code editor loads from jsDelivr. If a network policy blocks it, SQL Studio falls back to a plain text box after 15 seconds, and Run and Save still work.

> **Note: You Should Know**
>
> **Publish nothing until step 5.** A piece published early, with empty settings, can keep answering with them for a few minutes after you publish the finished version, and sign-in fails until it catches up.

1. *On your computer*
   **Download the three release files**
   Each link downloads the file from the latest release on GitHub. Open the files in a code editor like the free VS Code, not in Word or TextEdit - they can turn the code's straight quotes into curly ones.

   | Piece               | Download                                                                                                                                        | Its first line                              |
   | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
   | SQL Studio Backend  | [`sql-studio-backend.html`](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/src/code-resources/sql-studio-backend.html)       | `<script runat="server">`                   |
   | SQL Studio Frontend | [`sql-studio-frontend.min.js`](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/src/code-resources/sql-studio-frontend.min.js) | `/* SQL Studio`, then the release's version |
   | SQL Studio          | [`sql-studio.html`](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/src/cloud-page/sql-studio.html)                           | `<script runat="server">`                   |

   You can also download everything as one ZIP, [`sqlstudio-main.zip`](https://github.com/MateuszDabrowski/sqlstudio/archive/refs/heads/main.zip), and use the same three files from its `src` folder. Beside them sit `sql-studio-frontend.js` and `sql-studio-backend.readable.html`, the same code with its comments, for reading. Paste the `.min.js` and `sql-studio-backend.html`: the `.min.js` is the same code at a third of the size, and MCE serves it much faster.
2. *Web Studio → CloudPages, in the parent Business Unit*
   **Create the three pieces, without publishing them**
   Create them in one folder. Save each one and open it, then copy its URL from the top of the editor.

   | Name it             | Create it with                             |
   | ------------------- | ------------------------------------------ |
   | SQL Studio Backend  | Code Resource → JSON                       |
   | SQL Studio Frontend | Code Resource → JavaScript                 |
   | SQL Studio          | Landing Page, in Code View, with no layout |

   Start SQL Studio from a blank page with no layout, as with any Cloud Page App, since a layout adds its own HTML and styles around SQL Studio and breaks its full-height screen. **If your account has private domains**, CloudPages asks for URL settings as you create each piece: pick your domain, give each piece its own Site Key, like `sql-studio`, `sql-studio-backend` and `sql-studio-frontend`, never a blank one, and turn HTTPS on.
3. *In your code editor*
   **Paste the three URLs into the settings**
   The settings are lines near the top of two of the files, under `1. CONFIGURATION`. Find each one by searching the file for its placeholder with Ctrl+F (Cmd+F on a Mac), paste the URL over the placeholder, keep the quotes, and save the file.

   | In this file                                            | On this line                                          | Paste the URL of             |
   | ------------------------------------------------------- | ----------------------------------------------------- | ---------------------------- |
   | `sql-studio-backend.html`                               | line 22: `var pageURL = 'SQL_STUDIO_PAGE_URL';`       | SQL Studio, the Landing Page |
   | line 23: `var backendURL = 'SQL_STUDIO_BACKEND_URL';`   | SQL Studio Backend                                    |                              |
   | `sql-studio.html`                                       | line 19: `var backendURL = 'SQL_STUDIO_BACKEND_URL';` | SQL Studio Backend           |
   | line 20: `var frontendURL = 'SQL_STUDIO_FRONTEND_URL';` | SQL Studio Frontend                                   |                              |

   These settings are not a menu in MCE. A filled-in line keeps its quotes: `var backendURL = 'SQL_STUDIO_BACKEND_URL';` becomes `var backendURL = 'https://pages.example.com/sql-studio-backend';`. `sql-studio-frontend.min.js` has no settings, and you paste it as it is in step 5.
4. *Setup → Platform Tools → Apps → Installed Packages*
   **Create the Installed Package**
   Choose New and add two components:

   - **Marketing Cloud App:** the login and the logout endpoint are both SQL Studio Backend's URL.
   - **API Integration**, Web App type: the Redirect URI is SQL Studio Backend's URL too. Tick Data Extensions read and write, and Automations read, write and execute. Leave "offline access" off.

   On its Access tab, pick the Business Units and roles that should see SQL Studio in the AppExchange menu. Then paste three of its values into the settings of `sql-studio-backend.html`, the same way as the URLs:

   | Setting                 | Paste                                                                                               |
   | ----------------------- | --------------------------------------------------------------------------------------------------- |
   | line 24: `clientID`     | the Client ID                                                                                       |
   | line 25: `clientSecret` | the Client Secret                                                                                   |
   | line 26: `clientBase`   | the tenant subdomain of the API Base URI: the 28 characters that start with `mc`, not the Client ID |

   A new package can take a couple of minutes to show up in the Installed Packages list. If it is not there right after you save it, wait and refresh the list. Creating it again gives you a second package. Select the subdomain by dragging - a double-click stops at its hyphen.
5. *Web Studio → CloudPages*
   **Paste the code, then publish**
   Select the whole file in your code editor with Ctrl+A (Cmd+A on a Mac), copy it, and paste it over everything in its piece. Publish the two Code Resources first and SQL Studio last. SQL Studio loads the other two, and published last it never opens before they are live.

   | Piece               | File                         | Publish |
   | ------------------- | ---------------------------- | ------- |
   | SQL Studio Backend  | `sql-studio-backend.html`    | first   |
   | SQL Studio Frontend | `sql-studio-frontend.min.js` | first   |
   | SQL Studio          | `sql-studio.html`            | last    |

   Leave the other settings as they are. Three of them are choices you may want to make before you publish:

   - `historyDE`: whether query history stays in each browser, or is also kept in MCE, where anyone with Data Extension access in SQL Studio's Business Unit can read it.
   - Snippets are on by default, and the [full guide's step 7](https://github.com/MateuszDabrowski/sqlstudio/blob/main/docs/DEPLOYMENT.md#7-data-extensions) has the one line that turns them off.
   - Saving into existing Data Extensions is on by default too, and the full guide names the one risk to weigh and the line that turns it off.
6. *The AppExchange menu*
   **Open SQL Studio**
   Wait about five minutes after publishing, then open SQL Studio from the AppExchange menu. Run `SELECT TOP 10 SubscriberKey FROM _Subscribers` to check that rows come back.
   On this first open, SQL Studio creates its sign-in log and error log and sets their retention, and the Status tab says so once: "First run: SQL Studio created its Data Extensions in the SQL Studio folder." Only if MCE does not let it set the retention does a second notice ask you to set it by hand: 1 day for SQL Studio Auth Log and 180 days for SQL Studio Error Log.

### Update SQL Studio

An update replaces code and keeps your settings, in the same order as the first deployment. You do not have to watch the repository. Once a day, SQL Studio checks for a new release and shows an Update badge in the toolbar, with the key changes and a link to this guide.

1. *Web Studio → CloudPages*
   **Replace SQL Studio Frontend**
   Paste the new `sql-studio-frontend.min.js` over all of SQL Studio Frontend, and publish. It has no settings to keep.
   Up to 1.0 the Frontend was `sql-studio-frontend.js`. The `.min.js` is the same code without its comments, and opens much faster.
2. *Web Studio → CloudPages*
   **Replace the app code of the other two**
   In SQL Studio Backend, and in SQL Studio when the release changed it, select from the "APP CODE - replace from here on update" line to the end, paste the same range from the new file, and publish. Your settings sit above that line and stay as they are.
   A release that adds or renames a setting says so in the changelog, and until you copy its new settings section across, SQL Studio shows a message that yours is from an older release. If you added the `snippetsDE` line to the Backend's settings, carry it over into the new section - the release file never has it.
3. *In SQL Studio*
   **Check the build**
   Hard refresh and open Help > About SQL Studio. Its Build row shows "Frontend" and eight letters and digits. They must equal the end of the first line of the Frontend file you pasted.
   If they differ, MCE is still serving the older file. Paste, save and publish again.

> **Note: You Should Know**
>
> **For 1.5.0, paste all three files:** the Frontend, the Backend and the Cloud Page, in that order, with the Cloud Page last. The new Cloud Page keeps the Frontend in your browser, and a later open of the same build skips the download. An older Cloud Page still works with the new Frontend, but opens slower. 1.5.0 adds no setting.

## Your data

SQL Studio has no account of its own and no server of mine. Everything it creates, changes or runs for you in MCE uses your own login, in your own account. Shared snippets are the one exception. The Backend keeps them in its own Data Extension and checks every change against your sign-in. It reads the status and results of its own runs, and the names and fields of the parent Business Unit's shared Data Extensions, through WSProxy inside MCE. The requests your browser makes outside MCE carry no query and no result, and the one way a query leaves your account is Document. It hands the query's names and expressions to Diagramforce inside your browser.

### Where it lives

Your queries and their results stay in MCE, in objects SQL Studio creates in your account:

- **A sign-in log**, holding a hash of your session id, your access token encrypted and valid for about 20 minutes, and your MCE user id, name and email, with a 1-day retention.
- **An error log**, holding backend error messages cut to 2,000 characters, never with a token, a session id or the client secret, with a 180-day retention.
- **A temporary Data Extension per run**, with a 1-day retention. A new run in the same tab deletes the previous one, and once a day SQL Studio deletes your own leftovers older than six hours when you open it.
- **An optional history Data Extension**, only if your admin turns it on, holding every user's own SQL text with its row count and run time, with a 90-day retention.
- **Up to four Query Activities per user**, each keeping the SQL of the last query it ran, and up to four more, named like those with " - move" at the end, that Save to DE uses to move rows. SQL Studio never deletes them.
- **The Action Log of those Query Activities**, which MCE keeps for every run. When a run fails, the entry can quote the value of the row that failed, such as an email address the query tried to turn into a number. Anyone who can open the activity in Automation Studio can read it, and deleting the activity does not delete its log. TRY_CAST and TRY_CONVERT return NULL for such a value instead, and leave nothing in the log.
- **A shared snippets Data Extension**, unless your admin turns snippets off, created on the first save. It holds each snippet's name and SQL with its author's MCE user id and email, with no retention.
- **The Data Extensions you save results into**, in the folder and with the retention you pick. SQL Studio never deletes them, and it replaces the rows of one you already have only with Overwrite, after asking.

Any user with Data Extension access in the Business Unit can read these Data Extensions while they exist, your results included. The sign-in log gives them nothing to use: the session id is stored as a hash, and the token is encrypted with a key derived from the client secret. Its rows still last one day, and SQL Studio requests no refresh tokens, so even someone who reads the client secret in the Backend finds only tokens that expire within 20 minutes. In your browser, the new Cloud Page keeps a copy of the Frontend's code - the app's code, no data of yours - in the browser's Cache Storage, and a later open of the same build skips the download. SQL Studio also keeps your tabs' query text, your local history, the Business Unit's Data Extension list, the folder of your last Save to DE and your settings, in local storage for your Cloud Page's address.

### What leaves your account

Four kinds of request, all from your browser, and the last two only when you ask for them. The Backend, which runs on MCE's servers, calls only MCE's own APIs.

- **The code editor**, Monaco, loads from the jsDelivr CDN, pinned to version 0.52.2. Its loader file carries a Subresource Integrity hash, and your browser refuses it if it differs from the file SQL Studio expects, and the loader then fetches the rest of the editor from the same pinned path.
- **An update check**, once a day per browser, reads a small release file from SQL Studio's GitHub repository, sending no cookies and no page address.
- **The plugin download**, only when you click the download button under Help → Write SQL with Claude, fetches the SQL Studio plugin file (before 1.5.1, the skill file it replaced) from the same repository, also with no cookies and no page address.
- **Document**, only when you click one of its diagrams, opens Diagramforce, my free and open source diagramming app, at diagramforce.com in a new tab. Once that tab is ready, SQL Studio hands it the diagram inside your browser, addressed to diagramforce.com alone. The diagram holds table and field names, the Query Activity's name and the query's expressions as written, never rows. Diagramforce has no server of its own, no cookies and no analytics, and it keeps the diagram in your browser, or in your own Google Drive if you connected one.

None of the requests carries a query, a result or your login - Document's diagram goes from one tab to the other inside your browser. jsDelivr, GitHub and Cloudflare, which serves Diagramforce, see what any server sees on a request: your IP address and your browser. For the editor's files, that usually includes your Cloud Page's domain as well. There is no analytics, no telemetry and no crash reporting. The links in the Help menu, the About dialog and hover documentation, to my articles, Microsoft Learn and Salesforce Help, open only when you click them.

## Get SQL Studio

[Deploy SQL Studio](https://mateuszdabrowski.pl/sql-studio/#install)
[View on GitHub](https://github.com/MateuszDabrowski/sqlstudio)
