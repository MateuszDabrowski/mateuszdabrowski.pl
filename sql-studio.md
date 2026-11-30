# SQL Studio - Better Query Studio Alternative for Marketing Cloud

> The free, open-source SQL editor for Marketing Cloud Engagement, and an alternative to Query Studio 2 that runs inside your own account. Write, run, save and document SQL, with no result ever leaving it.

Source: https://mateuszdabrowski.pl/sql-studio/  
Author: Mateusz Dąbrowski  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

![SQL Studio logo](https://mateuszdabrowski.pl/img/apps/diagramforce-icon.webp)

The SQL editor that runs inside your own account

SQL Studio is a free, open-source SQL editor for Marketing Cloud Engagement (MCE). Write a query, run it, check the results right below it and save it as a Query Activity once it works. Lint flags what MCE would refuse before you run anything, most of it with a one-click fix, and History keeps your past runs with their SQL. It runs inside your own MCE account as a [Cloud Page App](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ssjs/snippets/sfmc-cloud-page-apps/) your admin deploys and updates, and everyone signs in with their own MCE login and permissions. No result ever leaves your account, and a query leaves it only when you open it in Diagramforce, my diagramming app, which has no server of its own.

[View on GitHub](https://github.com/MateuszDabrowski/sqlstudio)
[Read the deployment guide](https://mateuszdabrowski.pl/sql-studio/#deployment-guide)

Free and open source.

![SQL Studio in Marketing Cloud Engagement, running the email sends debugging query from my SQL snippets, with its results below and the Data Views, Data Extensions and Snippets on the right](https://mateuszdabrowski.pl/img/apps/sql-studio/hero.webp)

## Why SQL Studio

Query Studio was the fast, easy way to write and test SQL in MCE. When it was removed from AgentExchange, I built SQL Studio to replace it. Then, on 9 October 2026, Query Studio made a comeback: Salesforce Labs put Query Studio 2 on AgentExchange, with a Query Builder and its own query check. I still believe that for many, SQL Studio will be the better solution, so let's dive deeper into the differences.
SQL Studio does the same job from inside your own account, where it runs on MCE's own servers as a Cloud Page and two Code Resources. No query or result passes through any other server, and there is nothing to add to your login allowlist. Everything it creates, changes or runs for you uses your own login and permissions. It sends your SQL to MCE exactly as you wrote it and runs it as a real Query Activity, so **a query that works in SQL Studio works in Automation Studio**, and the other way round. And as all of its code is open on GitHub, your admin or security team can check what it does before deploying it.

### SQL Studio or Query Studio 2?

|                        | Query Studio 2                                                                                                                               | SQL Studio                                                                                                                                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install and updates    | From AgentExchange in a few clicks, and updates arrive on their own                                                                          | By hand with the [deployment guide](https://mateuszdabrowski.pl/sql-studio/#deployment-guide), and your admin pastes each release, following the [update guide](https://mateuszdabrowski.pl/sql-studio/#updating)                 |
| Where it runs          | Outside your MCE account: its calls come from four IP addresses, which you add to the login allowlist if your account restricts logins by IP | Inside your MCE account, as a Cloud Page and two Code Resources, with nothing to add                                                                                                                                              |
| Source and support     | Salesforce Labs: source not published, and the community boards, with no guaranteed support from Salesforce                                  | Open on GitHub under the EUPL 1.2, with support from me through GitHub and the feedback address below                                                                                                                             |
| Checking a query       | Check Query, which also asks MCE whether the SQL is valid, and live error marks with a Fix All                                               | [Lint](https://mateuszdabrowski.pl/sql-studio/#lint) shaped by 400 tests of MCE's SQL engine, with one-click fixes, and the same rules for Claude in the [SF MCE SQL skill](https://mateuszdabrowski.pl/sql-studio/#claude-skill) |
| Join and date diagrams | None                                                                                                                                         | A [Venn](https://mateuszdabrowski.pl/sql-studio/#join-venn) of the rows each JOIN returns and a [timeline](https://mateuszdabrowski.pl/sql-studio/#date-timeline) of the dates each condition keeps, in the hover                 |
| Documenting a query    | None                                                                                                                                         | [Document](https://mateuszdabrowski.pl/sql-studio/#document), as a ready document for Confluence, Jira or Markdown, and in Diagramforce as a data model or a field lineage                                                        |
| Shared snippets        | None                                                                                                                                         | [Snippets](https://mateuszdabrowski.pl/sql-studio/#snippets) shared with your team                                                                                                                                                |

So which one should you pick? If you want a one-click install that you can then forget about, get Query Studio 2. If you want the power, with everything kept inside your own account, get SQL Studio.

### Key features of SQL Studio

Query Studio was a huge timesaver for a quick query or a check on a Data View. My [AgentExchange Solutions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/appexchange-solutions/#query-studio-2) overview now covers its successor, Query Studio 2. SQL Studio keeps what made it useful and fixes the gaps my SQL articles point out, from valid SQL that the original Query Studio refused to error messages that are hard to debug. It also adds the tools I missed in it, from lint and shared snippets to saving results in a Data Extension.

## What's inside

### Four Queries, Running at Once

Four query tabs sit above the editor, and each keeps its own query, results and messages. Every tab runs on its own Query Activity, so you can start a long query in one tab and keep working in another. The tabs also show where each query is at a glance: a spinner while it runs, a check with the row count and run time when it finishes, and an error mark when it fails. Close SQL Studio and come back later, and your tabs in that Business Unit return with their last results, as long as their temporary Data Extensions still exist.

![Four query tabs above the editor: one finished with its row count, one running, one failed and one not run yet](https://mateuszdabrowski.pl/img/apps/sql-studio/tabs.webp)

### Every Data Extension and Data View, One Search Away

The sidebar lists the System Data Views and your Business Unit's Data Extensions, and finds any of them as you type. It reads the list page by page, so it opens quickly even in a Business Unit with thousands of Data Extensions. Autocomplete suggests keywords, functions, tables and fields, and it keeps what you type, so `SELECT ID` and Enter stays `ID`. After `=` or inside `IN (...)`, it even suggests the known values of fields such as status codes and bounce categories, so you do not have to look them up elsewhere. Hover over a table or function to see what it does, with links to my field references for the System Data Views, Salesforce's documentation and Microsoft's T-SQL reference.
Every table in the sidebar also has a **Join to the query** icon. Click it, and SQL Studio writes that table's whole join into your query: the `LEFT JOIN`, a free alias and the `ON` conditions to the table it relates to, lined up the way Format would lay them out. It knows the relationships between the System Data Views, a Data Extension's send relationship and the key fields two Data Extensions share, so a query on `_Sent` gets its `_Job` join in one click.

![A query on \_Sent with the \_Job join that Join to the query wrote, and the pointer on the Join to the query icon of \_Open in the sidebar](https://mateuszdabrowski.pl/img/apps/sql-studio/join.webp)

### Snippets Shared with Your Team

Some SQL you write again and again, such as the joins around a sales table or the filter that leaves out test sends. Save it once as a snippet, with the save icon in the Snippets title, and everyone who uses SQL Studio in your Business Unit can insert it into their query with a click. Hover over a snippet to see its SQL, who saved it and when. Only its author can rename or delete it, and the snippets live in a Data Extension in your own account, which SQL Studio creates on the first save.

![The Snippets section of the sidebar, with the tip of a snippet showing its SQL and who saved it](https://mateuszdabrowski.pl/img/apps/sql-studio/snippets.webp)

### Lint for What Marketing Cloud Engagement Refuses

Some SQL looks fine and still fails in MCE, sometimes only once MCE saves or runs it. SQL Studio's lint flags these problems in the editor, before you run anything, and Validate and Run then check your query against MCE's own Query Activity rules. The lint catches an unpaired apostrophe in a comment, which stops MCE from saving the query, and a query that opens with a common table expression, which MCE does not support. It knows the valid T-SQL that MCE's own query check refuses, such as tables separated by commas, which MCE calls an old style JOIN, and a window function in WHERE. It flags functions newer than the SQL Server 2022 that MCE runs, such as REGEXP_LIKE, and a Text column compared to a Number column in a join, which fails as soon as one value is not a number, and more. And it reports nothing for valid SQL that MCE runs, such as GROUPING SETS, join hints and TABLESAMPLE. These rules come from 400 tests on a real MCE account, which also showed that MCE's save treats a `--` line comment as never closed, so everything below it becomes part of the comment. The lint flags every line comment and writes it as a block comment in one click. It also catches the date and time traps: a BETWEEN whose bounds are reversed, Y in DATEADD or DATEDIFF read as day of year, a `GETDATE() AT TIME ZONE` that converts nothing, a time zone name SQL Studio does not know, a WHERE that turns a LEFT JOIN into an inner one, and dates compared across time zones. For a query that can return a key of its target twice, the fix is yours to choose: keep the newest row per key, or keep one row per key. Every finding says in plain words what is wrong and how to fix it. Most come with a one-click fix, and **Fix all** applies every safe fix at once.

![Lint findings in the Status tab, each with a one-click fix, and Fix all](https://mateuszdabrowski.pl/img/apps/sql-studio/lint.webp)

### See What a JOIN Returns

Rest the pointer on a JOIN, on the LEFT, RIGHT, FULL, INNER or OUTER before it, or on the FROM of a query that joins, and the hover draws a Venn of every table in that FROM. The areas the joins return are green, so you see which rows each table keeps. Two or three tables are circles and four are the classic four ellipses, each alias sits in its own area, and a key under the drawing names the table behind each alias. Beside it, the hover keeps the keyword's own documentation.
The Venn reads your WHERE too. An area the WHERE removes is hatched in red, with a line that says why, such as `YEAR(o.EventDate) = 2026` needing a row of `o`, so it removes the rows that have none. When that happens to a LEFT JOIN, SQL Studio warns you that the join now works as an inner one, which is the usual reason a LEFT JOIN seems to lose rows. The Venn covers joins of up to four tables, as more would not read clearly.

![The hover of a JOIN in a query of three or four tables with a WHERE: a Venn of its FROM, with the areas the joins return filled in green and the areas the WHERE removes hatched in red](https://mateuszdabrowski.pl/img/apps/sql-studio/join-venn.webp)

### See Which Dates a Condition Keeps

Rest the pointer on a date function in a condition, such as GETDATE or DATEADD, or on its BETWEEN or its date column, and the hover draws a timeline of the moments the condition accepts. The window is green, with a mark for now, so `DATEADD(DAY, -30, GETDATE())` reads as the last 30 days, relative to the run. The lines under it give the window in MCE server time and in your own time zone, and it reads AT TIME ZONE too.
The lines also warn of the traps that catch people: DATEDIFF counts midnights and not elapsed time, a date alone ends a window at midnight and leaves out the rest of that day, and a window in the future or one that is empty matches no row. A BETWEEN with its bounds the wrong way round draws as empty, and tells you to swap them.

![The hover of a date condition: the documentation of its function, and a timeline of the window the condition keeps, relative to the run, with its times in MCE server time and in the user's own time zone](https://mateuszdabrowski.pl/img/apps/sql-studio/timeline.webp)

### Paged Results and a Full CSV Export

Run creates a temporary Data Extension, runs your query into it and opens the results in a paged, sortable grid with a filter on every column. Columns that select a Date, Number, Decimal or Boolean field keep that type, so dates sort as dates and numbers as numbers. That holds through a derived table, a CTE and functions such as LAG and MAX too, so a date shows as its field does. Export CSV downloads every row, across all pages. Edit the query after a run, and its rows grey out under "Edited since this run" until the query matches again, so you always know which SQL they came from. When a run fails, you see MCE's own error message, followed by SQL Studio's explanation and fix wherever it recognises the error. That includes a query that fails while it runs, which would otherwise look like a run that found no rows.

Every run also shows how many API calls it used, and About shows the total for your session. Why does it matter? Because API calls count against your licence's [yearly API limit](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/licence-limits/). In my tests, a simple `SELECT TOP 10` cost 10 calls in all, and a 5-minute query about 13, as SQL Studio checks on a long query less often the longer it runs.

![A finished run's results grid, with the run summary, Export CSV and Save to DE above it](https://mateuszdabrowski.pl/img/apps/sql-studio/results.webp)

### Save Results to a Data Extension

Results you want to keep, such as an audience to send to or an extract for a colleague, go into a Data Extension with **Save to DE**, right next to Export CSV. SQL Studio drafts a new one from your results: a name from the query's first table and today's date, the folder you saved into last, and a field for each column. A field you selected keeps its type and length, such as a Date, a Number or an EmailAddress. A computed column gets the type its SQL gives, such as a Number for COUNT or a Date for DATEADD, and when every row is on screen, a column of dates or whole numbers takes that type from its values. Anything else becomes Text, 254 characters long unless its values need more. You pick the retention and, when you want to send to it, its relationship to Subscribers, and SQL Studio says how many API calls the save takes before you click Save.
SQL Studio then creates the Data Extension with your own login and moves the rows into it with the tab's own Query Activity, so there is no export and no import to do. A Text field with no length, which holds values past 4,000 characters, is there too, but only when you clear the length yourself, as such a field can slow queries down and its long values count against your account's Data Extension storage.
To add the rows to a Data Extension you already have, choose Existing Data Extension and find it by its name or the start of its key. Each column goes to the field of the same name, and you pick Append, Update or Overwrite. Before anything moves, SQL Studio checks that every required field has a column and warns of a value on screen that its field cannot hold, such as a decimal in a Number field. Overwrite asks first, with the number of rows the Data Extension holds, as it replaces all of them. When you choose a Data Extension, SQL Studio also checks that it still exists, and points you to MCE's Recycle Bin when it is gone.

![The Save to DE dialog, with its choice of a new or an existing Data Extension at the top, drafted from a run's results with a field for each column, the retention and the send relationship to Subscribers](https://mateuszdabrowski.pl/img/apps/sql-studio/save-to-de.webp)

### Save, Open, History and Format

Save as turns your query into a new Query Activity, with the target Data Extension and the Overwrite, Update or Append action you pick, and checks your columns against the target's fields before it saves. Save and Save As stop on lint errors, as Run does, and so does Save to DE when it runs your query again, because MCE accepts some broken queries at the save and fails them only when an automation runs them. **Save anyway** takes you past the stop when you know better. Open loads any saved Query Activity into a tab, and Save then updates it, asking before it overwrites its SQL. History keeps your past runs in your browser, and hovering over an entry, or over a tab you are not on, shows its SQL. Your admin can also turn on server-side history, which follows you across devices, but anyone with Data Extension access in the Business Unit can read it. Format lays your query out by [my SQL style guide](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-style-guide/), the one my SQL articles follow.
Open filters your saved queries as you type and keeps them for your session, with a Reload button for the ones saved since. Open, History and every list you choose from work from the keyboard: the arrow keys move, Enter opens or chooses, and Escape closes. In Save as, the target Data Extension and the folder are searches too, and the target list leaves out synchronized Data Extensions, as Automation Studio does not offer them either.

### Document This Query, in Text or in Diagrams

A query that feeds an automation stays in your account long after you wrote it, and the next person who opens it wants to know what it reads, how its tables join and where its rows end up. **Document**, in the toolbar, opens your query as a document inside SQL Studio. Type a Title and a Description, and the document lists the Query Activity and its target, the SQL, each source with its fields, what each join returns, each date filter and the query's output columns.
For a query tied to a Query Activity, it adds a Target section, with the target's fields and what the update type does with a repeated key, and a Checks section with the lint findings of the moment. It also marks the columns that copy personal data, such as an email address, and says when and with what it was documented. **Copy as rich text** pastes it into Confluence or Jira, **Copy Markdown** and **Download .md** give you the same text for wikis and files. SQL Studio makes the document in your browser, and sends it nowhere.
The diagrams are still one click away. At the bottom left of the panel, [Diagramforce](https://diagramforce.com), my free and open source diagramming app, opens your query in a new tab as a data model or as a lineage from each source field to the target. Only names leave SQL Studio for it, inside your browser, never a row of your data. [Your data](https://mateuszdabrowski.pl/sql-studio/#your-data) below has the details.

![The Document panel's rendered view of a query with joins and a date filter: its title and description, the Query Activity and target, the sources, what each join returns and the date filter's window](https://mateuszdabrowski.pl/img/apps/sql-studio/document-panel.webp)

### The Same Rules for Claude

SQL Studio's lint also works outside SQL Studio. The SF MCE SQL skill gives Claude the same rules, fixes and Format, so a query Claude writes for you is checked against what MCE refuses before you paste it anywhere. It knows the Data Views with their fields, my SQL style guide and the quirks I found on real MCE accounts, from the comma join that MCE calls an old style JOIN to the window function it refuses in WHERE. Give it the fields of your Data Extensions, and it also checks your columns against the target before a Query Activity runs. That makes it especially useful with the [MCP Server for MCE](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html), where Claude saves and runs queries for you.
Download the skill below, or from Help → Write SQL with Claude in SQL Studio. Then open Settings > Skills in the Claude app or on claude.ai and upload the `sf-mce-sql.skill` file, or unzip it into `~/.claude/skills/` for Claude Code. It comes with every SQL Studio release, and wherever Claude can reach GitHub, it tells you when a newer version is out.

[Download the SF MCE SQL skill](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/skill/sf-mce-sql.skill)

### Free, Commercial Use Included

SQL Studio is free for any Marketing Cloud Engagement account, your company's and your clients' included, under the European Union Public Licence 1.2 (EUPL 1.2). Read the [full text](https://github.com/MateuszDabrowski/sqlstudio/blob/main/LICENSE) on GitHub, or the [plain-language summary](https://github.com/MateuszDabrowski/sqlstudio#licence) in the README.

### Change It, Keep the Credit

You can change SQL Studio and share it, changed or not, and installing it in someone else's account, such as a client's, counts as sharing. A shared copy comes with its source code, keeps its copyright and licence notices intact, and stays under the EUPL 1.2. The SQL Studio name and the MD logo are not licensed under the EUPL, so only an unchanged copy may keep them. A changed copy gets its own name and logo, keeps my credit in its notices, and says that it is changed, and when. Filling in the settings sections is not a change.

## Support

Need help, found a bug, or want to suggest a feature? Email **sqlstudio_feedback \[at] mateuszdabrowski.pl**. Include your MCE edition, whether you are in a parent or child Business Unit, and the Frontend and Backend versions from Help → About SQL Studio. It makes most issues quicker to diagnose.

### Frequently asked questions

**Is SQL Studio a replacement for Query Studio?**

Yes. It does what Query Studio did: you write a query, run it into a temporary Data Extension and check the results right below your SQL. It also adds lint with one-click fixes, four query tabs, shared snippets and saving results to a Data Extension. If you are choosing between the two that exist today, [SQL Studio or Query Studio 2?](https://mateuszdabrowski.pl/sql-studio/#sql-studio-or-query-studio-2) above compares them row by row.

**Is SQL Studio free?**

Yes, for any Marketing Cloud Engagement account, your company's and your clients' included. It is open source under the EUPL 1.2.

**Does any of my data or SQL reach you?**

No. Your browser makes up to four kinds of request outside your MCE account: one for the code editor's files, one for a daily update check, one for the Claude skill when you download it from the Help menu, and one for Diagramforce when you open one of Document's diagrams. None of them carries your query, your results or your login. Document's diagrams hand the query's table and field names and its expressions to Diagramforce inside your browser, once its tab has loaded, and Diagramforce has no server to send them to. [Your data](https://mateuszdabrowski.pl/sql-studio/#your-data) below says what each one sends.

**Which Marketing Cloud Engagement edition and permissions do I need?**

Enterprise 2.0 or Core edition, with Data Extension and Automation Studio permissions for every user. The "Data Extension | Manage Data Extension Retention" permission is recommended, so temporary Data Extensions expire on their own. Without it, each new run deletes the previous run's temporary Data Extension, and SQL Studio deletes your own leftovers older than six hours when you open it.

**Who can see my snippets?**

Everyone who uses SQL Studio in your Business Unit, as sharing them is the point. In SQL Studio, only you can rename or delete your own. However, the snippets live in a Data Extension in the Business Unit that holds SQL Studio Backend, so anyone with Data Extension access there can read, change or delete them in Contact Builder. **Keep values you would not share out of a snippet's SQL.** If your team should not have snippets at all, your admin can turn them off with one line in the Backend's settings.

**Why does SQL Studio ask me to renew my session?**

Your SQL Studio session lasts about 20 minutes, like MCE's own access token, and SQL Studio renews it in the background while you work and on your first action after a break. If renewing fails, for example because you signed out of MCE, a Session expired dialog asks you to renew, and your query and results stay as they were. Why not a longer session? Because it would need a refresh token. SQL Studio keeps its tokens encrypted in its sign-in log, but someone who reads the client secret in the Backend could decrypt them, and a refresh token would stay usable for 30 days, against about 20 minutes for an access token.

**Why did SQL Studio turn blue after Cmd+A?**

Because the shortcut went to Marketing Cloud Engagement's own page. MCE's page has the keyboard focus right after you click its top bar, for example to switch Business Units, so Cmd+A (Ctrl+A on Windows) selects everything on it, and the browser highlights SQL Studio's whole frame along with it. SQL Studio cannot clear a selection that belongs to MCE's page, and MCE keeps it even as you move between its apps. To clear it, open the Business Unit menu and click the MID number of your current Business Unit, or reload the page. To avoid it, **move the pointer over SQL Studio before you press the shortcut**, as SQL Studio takes the keyboard focus back as soon as the pointer is over it.

**How do I update to a new release?**

Replace all of SQL Studio Frontend with the new release's file, as it has no settings. In SQL Studio Backend, and in the SQL Studio Landing Page when the release changed it (1.5.0 changed both), replace everything from the "APP CODE - replace from here on update" line down, then publish. Your settings sit above that line and stay as they are. [Updating](https://mateuszdabrowski.pl/sql-studio/#updating) below has the rest.

**Can I deploy SQL Studio for a client under my own brand?**

Yes, as a changed copy. Installing it in a client's account counts as sharing it, so the copy comes with its source code and stays under the EUPL 1.2. Give it your own name and logo, keep my credit in its copyright and licence notices, and say that it is changed, and when. An unchanged copy keeps the SQL Studio name and logo.

**Does SQL Studio support \[feature X]?**

What SQL Studio does today is listed above. If the feature you need isn't there, write in, as feature requests inform what ships next.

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

SQL Studio is one Cloud Page, two Code Resources and an Installed Package, built on the pattern from my [Solve with Cloud Page Apps](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ssjs/snippets/sfmc-cloud-page-apps/) article. The release files are ready to paste, so there is no external hosting and no build step. This section gives you the order and what to fill in. For the Data Extension fields, the troubleshooting table and every other detail, follow the full guide in the repository.

[Full deployment guide on GitHub »](https://github.com/MateuszDabrowski/sqlstudio/blob/main/docs/DEPLOYMENT.md)

### What you need

- Marketing Cloud Engagement, Enterprise 2.0 or Core edition.
- An admin who can create Installed Packages, Code Resources and Cloud Pages.
- The parent (Enterprise) Business Unit to install it in, also when your team works in one child BU and the parent is an empty shell. One deployment there serves every child BU. Only there does SQL Studio list the parent's shared and synchronized Data Extensions, such as the ones from Marketing Cloud Connect, with their fields for autocomplete.
- Data Extension and Automation Studio permissions for every SQL Studio user. The "Data Extension | Manage Data Extension Retention" permission is recommended, so temporary Data Extensions expire on their own. Without it, each new run deletes the previous run's temporary Data Extension, and SQL Studio deletes a user's own leftovers older than six hours when they open it.
- A modern desktop browser that can reach `cdn.jsdelivr.net`, where the code editor loads from. If a network policy blocks it, SQL Studio falls back to a plain text box after 15 seconds, and Run and Save still work.
- For Document, a browser that can reach `diagramforce.com` and allows pop-ups from SQL Studio's page.

### The steps

**Publish nothing until step 4.** A piece published early, with empty settings, can keep answering with them for a few minutes after you publish the finished version, and sign-in fails until it catches up.

1. **Get the code.** Download the three release files, and open them in a code editor such as the free VS Code, not in Word or TextEdit, which can turn the code's straight quotes into curly ones:

   | Piece               | Download                                                                                                                                        | Its first line                              |
   | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
   | SQL Studio Backend  | [`sql-studio-backend.html`](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/src/code-resources/sql-studio-backend.html)       | `<script runat="server">`                   |
   | SQL Studio Frontend | [`sql-studio-frontend.min.js`](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/src/code-resources/sql-studio-frontend.min.js) | `/* SQL Studio`, then the release's version |
   | SQL Studio          | [`sql-studio.html`](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/src/cloud-page/sql-studio.html)                           | `<script runat="server">`                   |

   Each link downloads the file from the latest release on GitHub. You can also download everything as one ZIP, [`sqlstudio-main.zip`](https://github.com/MateuszDabrowski/sqlstudio/archive/refs/heads/main.zip), and use the same three files from its `src` folder. Next to the Frontend's `.min.js` it also has `sql-studio-frontend.js`, the same code with its comments, for reading. Paste the `.min.js`: it is the same code made a third of the size, so MCE serves it much faster. The Backend has a copy too, `sql-studio-backend.readable.html`, which is the same code with its comments, for reading. Paste `sql-studio-backend.html`, not the readable one.
2. **Create the three pieces in a folder in Web Studio → CloudPages of the parent Business Unit, without publishing them.** Save each one and open it, then copy its URL from the top of the editor.
   **If your account has private domains**, CloudPages asks for URL settings as you create each piece: pick your domain, give each piece its own Site Key, such as `sql-studio`, `sql-studio-backend` and `sql-studio-frontend`, never a blank one, and turn HTTPS on.

   | Name it             | Create it with                             |
   | ------------------- | ------------------------------------------ |
   | SQL Studio Backend  | Code Resource → JSON                       |
   | SQL Studio Frontend | Code Resource → JavaScript                 |
   | SQL Studio          | Landing Page, in Code View, with no layout |

   Start SQL Studio from a blank page with no layout, as with any Cloud Page App, since a layout adds its own HTML and styles around SQL Studio and breaks its full-height screen. Then paste the three URLs into two of your downloaded files:

   | In this file                                            | On this line                                          | Paste the URL of                                                 |
   | ------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------- |
   | `sql-studio-backend.html`                               | line 22: `var pageURL = 'SQL_STUDIO_PAGE_URL';`       | SQL Studio, the Landing Page                                     |
   | line 23: `var backendURL = 'SQL_STUDIO_BACKEND_URL';`   | SQL Studio Backend                                    |                                                                  |
   | `sql-studio.html`                                       | line 19: `var backendURL = 'SQL_STUDIO_BACKEND_URL';` | SQL Studio Backend                                               |
   | line 20: `var frontendURL = 'SQL_STUDIO_FRONTEND_URL';` | SQL Studio Frontend                                   |                                                                  |
   | `sql-studio-frontend.min.js`                            | none                                                  | nothing: it has no settings, and you paste it as it is in step 4 |

   These settings are not a menu in MCE. They are lines near the top of each file, under `1. CONFIGURATION`. Find each one by searching the file for its placeholder with Ctrl+F (Cmd+F on a Mac), paste the URL over the placeholder, keep the quotes, and save the file, so `var backendURL = 'SQL_STUDIO_BACKEND_URL';` becomes `var backendURL = 'https://pages.example.com/sql-studio-backend';`.
3. **Create the Installed Package** in Setup → Platform Tools → Apps → Installed Packages → New, with two components:

   - **Marketing Cloud App:** the login and the logout endpoint are both SQL Studio Backend's URL.
   - **API Integration**, Web App type: the Redirect URI is SQL Studio Backend's URL too. Tick Data Extensions read and write, and Automations read, write and execute. Leave "offline access" off.

   A new package can take a couple of minutes to show up in the Installed Packages list. If it is not there right after you save it, wait and refresh the list, as creating it again gives you a second package. On its Access tab, pick the Business Units and roles that should see SQL Studio in the AppExchange menu. Then paste three of its values into the settings of `sql-studio-backend.html`, the same way as the URLs: the Client ID into `clientID` (line 24), the Client Secret into `clientSecret` (line 25), and the tenant subdomain of the API Base URI into `clientBase` (line 26). The subdomain is the 28 characters that start with `mc`, not the Client ID. Select it by dragging, as a double-click stops at its hyphen.
4. **Paste the code, then publish.** Paste each file, with its settings filled in, into its piece: select the whole file in your code editor with Ctrl+A (Cmd+A on a Mac), copy it, and paste it over everything in the piece's code in Web Studio.

   | Piece               | File                         |
   | ------------------- | ---------------------------- |
   | SQL Studio Backend  | `sql-studio-backend.html`    |
   | SQL Studio Frontend | `sql-studio-frontend.min.js` |
   | SQL Studio          | `sql-studio.html`            |

   Leave the other settings as they are. The one choice to make is `historyDE`: whether query history stays in each browser, or is also kept in MCE, where anyone with Data Extension access in SQL Studio's Business Unit can read it. Snippets are on by default, and the [full guide's step 7](https://github.com/MateuszDabrowski/sqlstudio/blob/main/docs/DEPLOYMENT.md#7-data-extensions) has the one line that turns them off. `sql-studio-frontend.min.js` has no settings at all. Publish the two Code Resources first and SQL Studio last. SQL Studio loads the other two, so this way it never opens before they are live.
5. **Open it.** Wait about five minutes after publishing, then open SQL Studio from the AppExchange menu. On this first open, it creates its sign-in log and error log and sets their retention, and the Status tab says so once: "First run: SQL Studio created its Data Extensions in the SQL Studio folder." Only if MCE does not let it set the retention does a second notice ask you to set it by hand: 1 day for SQL Studio Auth Log and 180 days for SQL Studio Error Log. Then run `SELECT TOP 10 SubscriberKey FROM _Subscribers` to check that rows come back.

### Updating

An update replaces code and keeps your settings, in the same order as the first deployment:

1. Replace all of SQL Studio Frontend with the new `sql-studio-frontend.min.js`, and publish. Up to 1.0 the Frontend was `sql-studio-frontend.js`: the `.min.js` is the same code without its comments, and opens much faster.
2. In SQL Studio Backend, and in SQL Studio when the release changed it, replace everything from the "APP CODE - replace from here on update" line down, and publish. Your settings sit above that line and stay as they are.

**For 1.5.0, paste all three files:** the Frontend, the Backend and the Cloud Page, in that order, with the Cloud Page last. The new Cloud Page keeps the Frontend in your browser, so a later open of the same build skips the download. An older Cloud Page still works with the new Frontend, but opens slower. 1.5.0 adds no setting. For the Backend and the Cloud Page, select from the "APP CODE - replace from here on update" line to the end, paste the same range from the new file, and keep the settings above it.

After an update, hard refresh and open Help > About SQL Studio. Its Build row shows "Frontend" and eight letters and digits, which must equal the end of the first line of the Frontend file you pasted. If they differ, MCE is still serving the older file: paste, save and publish again.

A release that adds or renames a setting says so in the changelog, and until you copy its new settings section across, SQL Studio shows a message that yours is from an older release. If you added the `snippetsDE` line to the Backend's settings, carry it over into the new section, as the release file never has it. You also do not have to watch the repository: once a day, SQL Studio checks for a new release and shows an Update badge in the toolbar, with the key changes and a link to the update guide.

## Your data

SQL Studio has no account of its own and no server of mine. Everything it creates, changes or runs for you in Marketing Cloud Engagement uses your own login, in your own account. Shared snippets are the one exception, as the Backend keeps them in its own Data Extension and checks every change against your sign-in. It reads the status and results of its own runs, and the names and fields of the parent Business Unit's shared Data Extensions, through WSProxy inside MCE. The requests your browser makes outside MCE carry no query and no result, and the one way a query leaves your account is Document, which hands its names and expressions to Diagramforce inside your browser.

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

Any user with Data Extension access in the Business Unit can read these Data Extensions while they exist, your results included. The sign-in log gives them nothing to use: the session id is stored as a hash, and the token is encrypted with a key derived from the client secret. Its rows still last one day, and SQL Studio requests no refresh tokens, so even someone who reads the client secret in the Backend finds only tokens that expire within 20 minutes. In your browser, the new Cloud Page keeps a copy of the Frontend's code, which is the app's code and no data of yours, in the browser's Cache Storage, so a later open of the same build skips the download. SQL Studio also keeps your tabs' query text, your local history, the Business Unit's Data Extension list, the folder of your last Save to DE and your settings, in local storage for your Cloud Page's address.

### What leaves your account

Four kinds of request, all from your browser, and the last two only when you ask for them. The Backend, which runs on MCE's servers, calls only MCE's own APIs.

- **The code editor**, Monaco, loads from the jsDelivr CDN, pinned to version 0.52.2. Its loader file carries a Subresource Integrity hash, so your browser refuses it if it differs from the file SQL Studio expects, and the loader then fetches the rest of the editor from the same pinned path.
- **An update check**, once a day per browser, reads a small release file from SQL Studio's GitHub repository, sending no cookies and no page address.
- **The skill download**, only when you click Download skill under Help → Write SQL with Claude, fetches the SF MCE SQL skill file from the same repository, also with no cookies and no page address.
- **Document**, only when you click one of its diagrams, opens Diagramforce, my free and open source diagramming app, at diagramforce.com in a new tab. Once that tab is ready, SQL Studio hands it the diagram inside your browser, addressed to diagramforce.com alone. The diagram holds table and field names, the Query Activity's name and the query's expressions as written, never rows. Diagramforce has no server of its own, no cookies and no analytics, and it keeps the diagram in your browser, or in your own Google Drive if you connected one.

None of the requests carries a query, a result or your login, as Document's diagram goes from one tab to the other inside your browser. jsDelivr, GitHub and Cloudflare, which serves Diagramforce, see what any server sees on a request: your IP address and your browser. For the editor's files, that usually includes your Cloud Page's domain as well. There is no analytics, no telemetry and no crash reporting. The links in the Help menu, the About dialog and hover documentation, to my articles, Microsoft Learn and Salesforce Help, open only when you click them.
