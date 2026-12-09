# MCE SQL Basics

> SELECT your data FROM Salesforce Marketing Cloud Engagement WHERE drag-and-drop Filters are not enough. A learning path from SELECT to window functions.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-basics/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-09  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

SELECT your data FROM Salesforce Marketing Cloud Engagement WHERE drag-and-drop Filters are not enough.

## How to segment data in MCE

Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) offers a few ways of segmenting data for your marketing needs. Out of the box, you can use Filters and SQL Query Activities.

Filters are a straightforward drag-and-drop solution for one-time (Filtered Data Extensions) or refreshed on-schedule (Data Filters with Automation) segmentation. Unfortunately, they are constrained, as they allow you to copy a single Data Extension with all its columns and filtered-down rows. That filtering can leverage source Data Extension values, another Data Extension values (through Data Relationship) or Measures. That's it. For real Marketing Automation, it's not enough.

This is why you are looking to learn about Marketing Cloud Engagement SQL. Along with Automation Studio Query Activity, it will allow you to deploy any segmentation scenario you want with complete control over the output columns, names and values. However, with great power comes some learning required.

There is also a third way - paid AppExchange solutions that offer you a way to eat a cookie and have a cookie: the full power of SQL with a drag-and-drop interface. For a price.

You can check my comparison of all the above options in my [here](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/appexchange-solutions/#mce-segmentation-solutions). This article will focus only on the most powerful and free option - MCE (Marketing Cloud Engagement) SQL.

## SQL in MCE

SQL (Structured Query Language) is one of the best ways to work with relational databases. And MCE's Data Extensions, with the help of Data Designer, offer precisely that. A relational database. The same is valid for system Data Views containing tracking data. Because of this, SQL is used in MCE whenever powerful segmentation is needed (mainly using Automation Studio).

The main difference from standard SQL (MCE uses more or less SQL Server 2022, although Salesforce's [SQL Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_as_sql_reference.htm\&type=5) still says 2016) is that MCE [supports only the `SELECT` statement](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#only-select-queries-are-valid). Neither `INSERT`, `UPDATE` or `DELETE` are officially supported. It is because the queries are executed as a part of the backend query and are limited to provide non-breakable functionality.

Do not expect anything newer than SQL Server 2022, though. I tested functions added in SQL Server 2025, and none of them work, while the [JSON functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-json-functions/) added in SQL Server 2022 run fine. Some 2022 additions fail as well, such as the `WINDOW` clause of [window functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#over-and-partition-by), while others, such as their `IGNORE NULLS`, work.

Another limiting characteristic of MCE SQL is visible in the data accessible by queries. Only data stored in data extensions or system data views is available. Moreover, you can save the results only to the data extensions. The reason is other data structures of MCE are not relational databases.

Finally, the significant limitation you might hit as your MCE grows is AutoKill. It will automatically [stop your query](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#query-failed-timeout) if the execution time exceeds the 30 minutes limit. Think about the query with the future in mind. It is vital for queries that are supposed to be the backbones of your data management flow in MCE. Even if it works great now, consider how it will behave once you have more data in the system. One of the great ways to not trigger AutoKill is to implement retention periods for the Data Extensions used in the query to limit input data. Another is to [split the query into parts](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#random-test-groups) that run in separate Query Activities.

## Where to learn MCE SQL

Before we start with the real deal, let's cover where to learn to write SQL. I recommend [SQL Studio](https://mateuszdabrowski.pl/sql-studio/), my free SQL editor for MCE. It runs inside your own account and passes your SQL on unchanged, which makes it perfect for quickly learning how to query. On top of that, its [lint](https://mateuszdabrowski.pl/sql-studio/#lint) flags what would fail before you run anything and suggests a one-click fix. You learn faster that way, both how SQL works and where the SQL Server behind MCE behaves differently.

If you cannot deploy SQL Studio, there are still two other ways to learn:

1. Query Activities in Automation Studio. It will be much less user-friendly because for each change in the query, you will have to update the target Data Extension manually and go through multiple steps across the platform to see the results. But it will let you train using the data you have in your platform.
2. [MC Snippets SQL Playground](https://mcsnippets.herokuapp.com/sql) created by Salesforce MVP Pato Sapir. It allows you to learn MCE SQL even if you don’t have [access to the platform](https://mateuszdabrowski.pl/sites/faq/salesforce/how-to-get-sfmc-hands-on-experience/). It’s limited to the Data Views (on Pato’s instance) and a Data Extension that you can create within the Playground itself. But you can spin it quickly and have everything on one screen. It’s a perfect tool for quick experimentation or sharing tested data transformations on sample data with colleagues.

I always start in [SQL Studio](https://mateuszdabrowski.pl/sql-studio/), and only once my SQL Query is complete and validated do I move it to Automation Studio.

> **Note: You Should Know**
>
> Writing SQL with Claude? Using [MCP Server for MCE](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html)? My SQL Studio plugin gives it the lint, fixes and format of SQL Studio, so the queries Claude writes for you already avoid what MCE refuses and follow my style guide. It also knows the Data Views with their fields, and with the fields of your Data Extensions it checks your columns against the target. [See how it works](https://mateuszdabrowski.pl/sql-studio/#claude-skill).
>
> [Download the SQL Studio plugin](https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/plugin/sql-studio.plugin)

Once you have the right tool, it’s time to get the right knowledge. There are few formats available. If you like reading followed by small knowledge checks - this page is the right choice. But if you prefer watching a video or a doing a challenge - Cameron Roberts and Sabuhi Yahya got you covered:

[Cam’s SQL Playlist](https://www.youtube.com/watch?v=g0SZmP3Kl_I\&list=PLYjAMqKETE1pc21Q4_cCGq7tGyy-vy8qc) | [Sabuhi’s SQL30 Challenge](https://marketingcloud30.com/challenge/sql30/)

## How to learn MCE SQL

Marketing Cloud Engagement SQL is very limited compared to the full power of Structured Query Language, but there are still many topics to cover. I split them into steps that slowly add more complex concepts to make it easier. Each should provide knowledge that you can actively use in your day-to-day work.

In each level, you will see:

1. Learning materials to read.
2. Exercise you can do in your MCE platform to test your skills.
3. Hint that can help you with the exercise if you are stuck.
4. Example solution to that exercise. Keep in mind that there might be more than one correct approach.

---

### Level 1 - SELECT, FROM, WHERE

Learn the three essential SQL statements for all queries. They will give you similar power to what Filters can do - with the bonus of choosing the columns you need for your final segment.

#### Learning materials

- [SELECT](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/) - just the first part, before the aliasing section.
- [FROM](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-from/) - whole article.
- [WHERE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) - the first part, before the Basic Operators, plus [Equality Operators](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#equality-operators) and [Logical Operators](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators). Don't worry about Comparison operators or shorthands for now. Don't worry about the examples with dates and unknown functions. We will get there. For now, think about how you can filter based on simple values like status.
- [System Data Views](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/) - the basics and [\_Subscribers](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_subscribers) Data View.

#### Check your skills

**Exercise**

Write a query that will find Subscriber Key for all Active (opted-in) Subscribers in your All Subscribers list.

**Hints**

1. All Subscribers List data is stored in [\_Subscribers](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_subscribers) Data View.
2. If you are running your query on a child Business Unit, you will need to use [`Ent.` prefix](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-from/#enterprise-system-data-views).
3. You don't have to [SELECT](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/) any columns but the SubscriberKey. You can use [WHERE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) on not selected columns.
4. Current status of a Subscriber is saved in the `Status` column of [\_Subscribers](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_subscribers) Data View as a string. You can use it for filtering with [WHERE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/).

**Solution**

```sql title="Solution working on Parent Business Unit"
SELECT SubscriberKey
FROM _Subscribers
WHERE Status = 'active'
```

Bonus: you can change the last line to, for example, `WHERE Domain = 'gmail.com'` to see how many Subscribers are using free Google inbox.

---

### Level 2 - JOIN, Aliasing, NULL

Learn how to leverage a second Data Extension or Data View, change the output's column name, and deal with basic `NULL` cases.

#### Learning materials

- [JOIN](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) - [JOIN Types](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types), [Joining ON](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#joining-on) and [Table Name Prefixes](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#table-name-prefix) sections. It might be helpful to check out the [visual cheatsheet](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#mce-sql-join-cheat-sheet).
- [Aliasing](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#aliasing-with-as) - just the Aliasing with AS and Custom values sections.
- [NULL functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/) - just the first three paragraphs and [IS NULL](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#is-null) section.
- [\_Sent](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_sent), [\_Open](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_open) and [\_Click](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_click) Data Views.

#### Check your skills

**Exercise**

Write a query that will find Subscriber Key for all Active (opted-in) Subscribers in your All Subscribers list that were sent an email in the last 6 months.

**Hints**

1. Don't write SQL from scratch. Leverage what you already have.
2. Sent data is stored in [\_Sent](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_sent) Data View.
3. You don't have to worry about the 6-month requirement because \_Sent Data View stores only six months of data.
4. You can chain multiple filters using [`WHERE` Logical Operators](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators).
5. [LEFT JOIN](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#left-and-right-joins) will add columns even if there is no data in the second table.
6. You can find those records without data in the second table using [`IS NULL`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#is-null).
7. You need to join tables [`ON`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#joining-on) a common value.

**Solution**

```sql title="Solution working on Parent Business Unit"
SELECT DISTINCT sub.SubscriberKey
FROM _Subscribers   AS sub
    LEFT JOIN _Sent AS sent
        ON sent.SubscriberKey = sub.SubscriberKey
WHERE
    sub.Status = 'active'
    AND sent.EventDate IS NOT NULL
```

`DISTINCT` keeps one row for each Subscriber Key, as the join returns a row for every email sent to that subscriber.

You can write this query without the filter on `sent.EventDate` but with `INNER JOIN _Sent` instead. The above version makes it easier to change the query for the bonus below.

Bonus: Change `IS NOT NULL` to `IS NULL` in the last line to see how many active Subscribers haven't received any communication in the last 6 months. It's an excellent segment for the win-back Journey!

---

### Level 3 - LIKE, CASE, Strings

Learn how to deal with string values, how to implement SQL version of if/else logic and how to make complex conditions calculating your data. With this, you are no longer limited to the data already available in the tables.

#### Learning materials

- [LIKE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-like/) - whole article, but focus on [LIKE with Wildcard](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-like/#like-with-wildcard), you will use it more. Check out also the [LIKE operator in WHERE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#like-operator) section.
- [CASE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/) - whole article plus [CASE operator in WHERE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#case-operator) section.
- [String functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/) - check out all, but focus on most frequently used [LEFT & RIGHT](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/#left--right), [LEN](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/#len) and [CHARINDEX](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/#charindex).

#### Check your skills

**Exercise**

Write a query that will find Subscriber Key for all Subscribers in your All Subscribers list and add a new column called `SubscriberKeyType`. In that new column, calculate whether the Subscriber Key is using an email address, Salesforce ID (and in this case - source object) or other. Possible values should be: `Email`, `Account`, `Contact`, `User`, `Lead`, and `Other`.

> **Note: You Should Know**
>
> For our need here, if the Subscriber Key has 18 characters, no `@`, and starts with three specific characters, it probably is a Salesforce ID. Those first three characters point to a specific Salesforce Object being a source of that record:
>
> - 001 = Account
> - 003 = Contact
> - 005 = User
> - 00Q = Lead

**Hints**

1. The easiest way to find an email is to use [LIKE with Wildcard](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-like/#like-with-wildcard) looking for `{something}@{domain}.{tld}`.
2. [CASE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/) returns the value assigned to the first matched scenario, so the order of `WHEN`s makes a difference.
3. You can use multiple conditions and [String functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/) in the `WHEN` checks.
4. [CASE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/) can create a new column when you use it in [SELECT with an alias](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#aliasing-with-as).

**Solution**

```sql title="Solution working on Parent Business Unit. The results will differ a lot depending on your MCE implementation."
SELECT
      SubscriberKey
    , CASE
        WHEN SubscriberKey LIKE '%@%.%'                                 THEN 'Email'
        WHEN LEN(SubscriberKey) = 18 AND LEFT(SubscriberKey, 3) = '001' THEN 'Account'
        WHEN LEN(SubscriberKey) = 18 AND LEFT(SubscriberKey, 3) = '003' THEN 'Contact'
        WHEN LEN(SubscriberKey) = 18 AND LEFT(SubscriberKey, 3) = '005' THEN 'User'
        WHEN LEN(SubscriberKey) = 18 AND LEFT(SubscriberKey, 3) = '00Q' THEN 'Lead'
        ELSE 'Other'
      END AS SubscriberKeyType
FROM _Subscribers
```

While you could use `LIKE` for all the conditions, `LEFT` will perform better in this `CASE` because it will only compare the first three characters instead of anywhere in the whole string.

This query is excellent for understanding what the source of your Subscribers is. It will be even more helpful later when you learn how to aggregate the data. With it, you will quickly see the exact number of subscribers from each source.

---

### Level 4 - Dates, WHERE operators, Conversion

Learn how to use the most important filter of all - date filtering. Read about essential date functions and what to do when you don't have the correct data type for your use case.

#### Learning materials

- [Date functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/) - [GETDATE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#getdate--getutcdate) and [DATEADD](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#dateadd) are the most important sections.
- [WHERE](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) - while we already covered parts of where, this is time to make a deeper dive into [Comparison operators](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#comparison-operators), [BETWEEN shorthand](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#between-shorthand) and [IN shorthand](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#in-shorthand).
- [Conversion functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/) - the whole article, but treat Data Types and Data Style Codes more as reference material.
- [\_Bounce](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_bounce) Data View.

#### Check your skills

**Exercise**

Write a query that will find Subscriber Key for all Subscribers in your All Subscribers list that joined the list within the last year and had a bounce on Google or Microsoft email between the first day of the current month (write that date manually, as a string) and today.

For this exercise, we will assume that Google users have emails like `something@gmail.com`, Microsoft users - `something@outlook.com` and Yahoo - `something@yahoo.com`.

**Hints**

1. Consider impact of the [JOIN type](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types) on the query output. Can you leverage it to minimise the data you are working on?
2. When writing the date comparison, take a pen and paper and draw a timeline with the part you want to capture. Seeing it makes it much easier to write it correctly.
3. When deciding whether to use shorthands - go with the most readable option.

**Solution**

```sql title="Solution working on Parent Business Unit"
SELECT sub.SubscriberKey
FROM _Subscribers       AS sub
    INNER JOIN _Bounce  AS b
        ON b.SubscriberKey = sub.SubscriberKey
WHERE
    sub.DateJoined >= DATEADD(YEAR, -1, GETDATE())
    AND b.Domain IN ('gmail.com', 'outlook.com', 'yahoo.com')
    AND b.EventDate BETWEEN CONVERT(DATE, '2023-01-01') AND GETDATE()
```

Bonus: Dive deeper into bounces by selecting SMTPBounceReason and SMTPMessage in the `_Bounce` Data View to learn more about the root cause of the bounces.

---

### Level 5 - Multiple JOINS, UNION, INTERSECT and EXCEPT

Learn to leverage data from multiple tables - the only limitations will be creativity and autokill function crashing queries after 30 minutes of execution ;)

#### Learning materials

- [JOINs](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#multiple-joins) - yup, everything. The Cheat Sheet at the end should be useful to visualise multi-JOIN fun better.
- [Journey Builder Data Views](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#journey-data-views) - both \_Journey and \_JourneyActivity.

#### Check your skills

**Exercise**

Find some active Journey from the last quarter that already had some email sends with engagement. Note the name of the Journey and Email Activity.

Write a query that will find Subscriber Key and Email Address for all Subscribers in your All Subscribers list that clicked a link in the first email activity in the Journey you selected.

Append a proof record with Subscriber Key equal to `level5exercise` and your email address.

**Hints**

1. Think about which tables you need for the task. The less, the better.
2. Think what [types of JOINs](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types) will be needed. To make it easier - take a pen and paper and draw a diagram. Seriously, it's super helpful as the number of tables grows.
3. Think about what columns you can join the tables in a way that will protect you from the fan out (a one-to-many relationship that results in more rows than needed in the output).
4. [UNION](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union) with [aliases](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#aliasing-with-as) is great for arbitrary added records in SQL.

**Solution**

```sql title="Solution working on Parent Business Unit"
SELECT
      sub.SubscriberKey
    , sub.EmailAddress
FROM _Subscribers               AS sub
    INNER JOIN _Click           AS c
        ON c.SubscriberKey = sub.SubscriberKey
        AND c.IsUnique = 1
    INNER JOIN _JourneyActivity AS ja
        ON ja.JourneyActivityObjectID = c.TriggererSendDefinitionObjectID
    INNER JOIN _Journey         AS j
        ON j.VersionID = ja.VersionID
WHERE
    j.JourneyName = 'SelectedJourneyName'
    AND ja.ActivityName = 'SelectedEmailActivityName'

UNION

SELECT
      'level5exercise'      AS SubscriberKey
    , 'your@email.address'  AS EmailAddress
```

Bonus: the fun with multiple joins [never ends](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/#solution).

---

### Level 6 - GROUP, COUNT, TOP and HAVING

Graduate from just playing with rows and start calculating the data to see patterns, outliers and problems. It is handy for MCE Administrators and Consultants performing analysis on the platform data.

#### Learning materials

- [Aggregate functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/) - focus on [GROUP BY](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#group-by), [COUNT](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#count) and [HAVING](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#having).
- [Order of operations](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-basics/#order-of-operations) - this is when it becomes tricky.
- [TOP](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#top) - focus on how to use it with [ORDER BY](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#top-with-order-by)

#### Check your skills

**Exercise**

Find the number of sends, unique bounces, and the bounce rate (percent of bounces vs sends) per domain from deliveries attempted in the last month. Filter the records to only those Domains with at least 100 sends. Order by the bounce rate descending and limit to the top 20 records.

If you send huge volumes, feel free to change the timeframe from last month to last week for the exercise.

**Hints**

1. Build query step by step and validate the output. In this case, it might be easiest to write SELECT for just the Domain with the suitable tables and date filter, then add the GROUP BY to validate aggregation and then go with additional aggregate functions.
2. All calculated values require an [alias](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#aliasing-with-as).
3. Pick the right [type of JOIN](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types) and correct set of joining rules so that you get precisely those rows that you need (limit the fan-out created by the possibility of many bounces per single send).
4. When building the date filter, the output will be completely different depending on which date you use (hopefully, not every send will have a bounce).
5. Unfortunately, in MCE, you cannot use alias in WHERE/HAVING/ORDER BY and similar places - you have to use the function/calculation.
6. When calculating Bounce Rate, do it so that the outcome is an integer equal to a percent.

Important: Because of a bug in [Query Studio 2](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/appexchange-solutions/#query-studio-2), as in the original Query Studio, you cannot have spaces around the multiplication symbol (`*`). Otherwise, it refuses the query with "'SELECT \*' statements are not allowed." SQL Studio sends your query to MCE unchanged, so it does not have this problem.

**Solution**

```sql title="Solution working on Parent Business Unit"
SELECT TOP 20
      s.Domain
    , COUNT(s.EventDate)    AS SendCount
    , COUNT(b.EventDate)    AS BounceCount
    , COUNT(b.EventDate) * 100 / COUNT(s.EventDate) AS BounceRate
FROM _Sent              AS s
    LEFT JOIN _Bounce   AS b
        ON b.JobID = s.JobID
        AND b.ListID = s.ListID
        AND b.BatchID = s.BatchID
        AND b.SubscriberID = s.SubscriberID
        AND b.IsUnique = 1
WHERE s.EventDate >= DATEADD(MONTH, -1, GETDATE())
GROUP BY s.Domain
HAVING COUNT(s.EventDate) >= 100
ORDER BY COUNT(b.EventDate) * 100 / COUNT(s.EventDate) DESC
```

Bonus: This query might be performance heavy. One option to make it perform better is to shorten the timeframe in the WHERE filter. Another would be to split this query into two - one getting cumulative counts and the second responsible for doing math for Bounce Rate. Also, check how the numbers change when selecting only Hard Bounces.

---

### Level 7 - PARTITION BY, ROW_NUMBER and LAG

Find the latest record of each subscriber or the time between two events in a single query. Window functions compare rows without collapsing them, which saves you a chain of Query Activities and a staging Data Extension.

#### Learning materials

- [Window functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/) - focus on [OVER and PARTITION BY](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#over-and-partition-by), [ROW_NUMBER](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#row_number) with its [ties](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#ties-in-row_number), and [LAG and LEAD](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#lag-and-lead).
- [Order of operations](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-basics/#order-of-operations) - window functions run after `HAVING`, which decides where you can filter on them.
- [Open](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_open) and [Job](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_job) Data Views.

#### Check your skills

**Exercise**

Find the last email each Subscriber opened in the last 30 days. Return their Subscriber Key, the name of that email, the date they opened it and how many days passed since the email they opened before it.

If you send huge volumes, feel free to change the timeframe from the last 30 days to the last week for the exercise.

**Hints**

1. Start with `_Open` alone. Number the opens of each Subscriber with [`ROW_NUMBER`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#row_number), newest first, and check the numbers before you add anything else.
2. Window functions cannot go into `WHERE`, and MCE does not accept `WITH`, so keep only number 1 with a `WHERE` in an outer query around a subquery.
3. Calculate [`LAG`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#lag-and-lead) in the same subquery. Once the outer `WHERE` keeps only the latest open, the earlier ones are gone, and `LAG` has nothing to look back at.
4. Use only unique opens (`IsUnique = 1`). Otherwise, the previous open is often the same email opened twice.
5. Two opens can share the same time, so end both `ORDER BY`s with `JobID` to [settle the ties](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#ties-in-row_number).
6. Join `_Job` on `JobID` to get the email name.

**Solution**

```sql title="Solution working on Parent Business Unit"
SELECT
      lastOpen.SubscriberKey
    , j.EmailName           AS LastOpenedEmailName
    , lastOpen.EventDate    AS LastOpenDate
    , DATEDIFF(DAY, lastOpen.PreviousOpenDate, lastOpen.EventDate) AS DaysSincePreviousOpen
FROM (
    SELECT
          SubscriberKey
        , JobID
        , EventDate
        , ROW_NUMBER() OVER (
            PARTITION BY SubscriberKey
            ORDER BY EventDate DESC, JobID DESC
          ) AS OpenRecency
        , LAG(EventDate) OVER (
            PARTITION BY SubscriberKey
            ORDER BY EventDate, JobID
          ) AS PreviousOpenDate
    FROM _Open
    WHERE
        EventDate >= DATEADD(DAY, -30, GETDATE())
        AND IsUnique = 1
) AS lastOpen
    INNER JOIN _Job AS j
        ON j.JobID = lastOpen.JobID
WHERE lastOpen.OpenRecency = 1
```

Bonus: swap `_Open` for `_Click`, and you get the last clicked email. Need the average number of days between opens instead? `AVG` cannot wrap `LAG` directly, so add one more query level around the subquery - [here is why](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#lag-and-lead).

---

## Writing with style

Knowing the available functions is one thing. Writing good and readable queries - another. MCE is always a team sport, so be sure to leverage the power of a [Style Guide](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-style-guide/) to improve the quality of your SQL.

## Fixing errors

Sooner or later, MCE will refuse one of your queries, sometimes with a message that points somewhere else entirely and sometimes with no message at all. My [MCE SQL Errors](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/) guide explains each error, which of the three checks it comes from, and how to fix the query behind it.

## Order of operations

One of the key things to remember when building more complex queries is the order of operations, as it will decide what is in the output:

[`FROM`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-from/) > [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) > [`GROUP BY`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#group-by) > [`HAVING`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#having) > [`SELECT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/) with [window functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/) > [`DISTINCT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#distinct) > [`ORDER BY`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#top-with-order-by) > [`TOP`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#top)

It means that rows filtered with `WHERE` will not be considered for `GROUP BY` and that `DISTINCT` deduplication will be applied to results grouped and filtered by `HAVING` - not the source data. Window functions see only the rows left after `HAVING`, which is why filtering on them needs a [subquery](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#row_number).

![Flowchart titled Marketing Cloud Engagement: SQL Order of Operations. FROM and SELECT are always in a query, the rest are optional. As you write it: SELECT runs 5th, DISTINCT 6th and TOP 8th, then FROM runs 1st, WHERE 2nd, GROUP BY 3rd, HAVING 4th and ORDER BY 7th. As it runs: 1. FROM reads the tables and joins them. 2. WHERE keeps the rows that match, and the rows it removes never reach GROUP BY. 3. GROUP BY groups the rows. 4. HAVING keeps the groups that match. 5. SELECT computes the columns and window functions; window functions see only the rows HAVING kept, so filter on them in a subquery. 6. DISTINCT removes duplicate rows, from the grouped and filtered result, not the source data. 7. ORDER BY sorts the rows, and in MCE it fails without TOP. 8. TOP keeps the first rows in that order.](https://mateuszdabrowski.pl/img/article/article-image-sfmc-sql-order-light.webp)

Diagram: the clauses in the order you write them and in the order they run, with what each step does to the rows. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zVpdc6M2FP0rGtrOtB1g-Ab7YWcSx85mGq9TJ23a6fSB2HJMF0sMiHjdjv97r8BfNMSI1IbNAwRZgnvOPVf3SvCP9CJ1dVny4STpqqmpmiRLH-AiEzMDVlAvpOkU9ckzPIarrovuf75Fo3iKY0RnaBThOMObwEgOYqsTecvrkJO_BXXNH9-Tun_kRrCAhVjbjCz4V5Yi3vWL1DUsWVrxExic8Lal1LUMTZbm0OhB499w1jRo8PmvIT88HIUAN59Bh2_0K9fsdeBqwO8gSz9Co6txc77j5qwShhdKGshIASQhVvIWGSU-SZQEx8EMuoKFMPQ3PoBBOEnr9Vo-AKcLgbONEnCm8za4t32QIRs4l6Ztb5B5J0e2jAPGMBGCpuvOATbDqnbcRYJWNEX8IRgFW2-9-PH3isLgQUoUg-jj1Q85Pt05Ob4QP2MyVfwQJrdkj3IQ0uXdTt5bnKanlQDVbectoJf8UBTguHD1CMNVW5ZUqQs3keEI99jTk1mFAoJ8BNN4vNo5PfvbkGLlpDj1SHlFAY24rvywigTb8kpI6AhwsJPquHB1nIPR3qycyJ7eN_QTQV8q9_3bfu-hCvNW4IXg7bhncrutop1Zb7p7HwNpoCwooUnkT7CM7gdDuFDG-BlyWSyjISYhlRHky4SGfiKjXd8CD1c39w83n6qZ0I1OCRW6bp_J_Y6KDkx7UwEnZuNhdFcpCdsoIcI1zsSDp6LcqKYoGIxHQ9Gw8LwDCjztTGGhq2hjVFNB8fixP-5XRoRulLHQOZMQDBVtzWpKCtfj0S93l79XqkHrlBBxvqnBVFFmGcpMa4qMjxe_3ny6rqwUzDJRiGSMd1FhqWhnV1NEjMZX_XG1KizTbVQVrooyy5pURZySRGxlY76jQg4Y2jyg6eIYOkeaYBIw3EJB4Ob1YJYc358FvMy_nmgWcE_mWzmf0MppmVKcVK1kt6x4dtla9shyb4z9aYLYHCPmP4U4QT6Zor9oQLLGhagKnNOqQBdUgWl5dVVQHeUlKjiaBRuUgS4mA7N01X9MBj9hHOUyiOmS_-MztPDZZN6CAJbzlShO1yvBqR-Z38YcHZ_h8IK-gNoJfsExXPmT-avs7lpux_1_q97XMAEXAHqM_ejQ6oX_5TYguEdTwrJ9MxyGQZQEAI3FKV4Xo8MQjA6rsLN1vuioqowaDBBDTDhQJdQMkGxneR8hLc2LpqDnbU1rxPPHC8EG_W6K-d3WzXdPjM9bBbQ4NXINWKIacJ1GKqTj20cNasAS1ICr19RAjy6ilOFcBhMapguS10nLgEzpEs1SMjncJG84WYri7rg1XwU8_gceSjBGlISrfaGQRz_6jCMGJlM0C0LGXx2QrHrMt5KT9Kmwm9xaXjUq8qotGFmObTQyu1ZtRjYYW7aYxhzbqb3-yAuxaRqFwcRnraVXCCRRkJ5Rs-ocxHSxzyF4mk0eeajARYyTNITwIZRlnfJXwdm71q--FHUEQ8Y1mlmoVW3HNBgyjpiaXLPuWu2exqzVShRCRRScXXeBdkPQsNeX-Rpt5gdhAjmWzWnKDl9HfLXR4ApGg6c1szA78hanwUBwxbTi6e67a_NZECcsr0gCkpfolH_D0EJwEHjKbvti88WPChr6LGU4TE0DFe0-nNlueUYQ0_wTFzgpT5Qxuih8UrPdEzvsxmjE-2SUEH4YF2IDlGGAUdK3_KcPGf1DnwAzYBMfN9m2Q0oiUzyFIRe8KfanQZpwIRUgGbUg6WKQjFYhmbUgGWKQzFYhWbUgmWKQrFYh2bUgWWKQ7FYhObUg2WKQnFYhubUgOWKQ3OYh_ble_ws)

## All SQL Guides
