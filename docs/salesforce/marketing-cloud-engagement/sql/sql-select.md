# MCE SQL Select

> Selected information on the SELECT statement in Marketing Cloud Engagement SQL. Aliases, TOP, DISTINCT, table prefixes, flow control and functions.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-14  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

Selected information on the SELECT statement in Marketing Cloud Engagement SQL

The `SELECT` statement opens each query. It picks the columns from the source data extensions and system data views and allows you to create entirely new data points.

The simplest version of this statement is `SELECT *`, which targets all available columns from the source. I do not recommend this approach, as it is terrible for your query's readability and performance. As Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) caches the source Data Extension column names when you save SQL Query Activity, you won't have added value of flexible selection. You will still have to edit and save the activity. Also, [Query Studio 2](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/appexchange-solutions/#query-studio-2) refuses this shortcut, as the original Query Studio did. Don't use `*`. And if you start a query with it anyway, my [SQL Studio](https://mateuszdabrowski.pl/sql-studio/) expands it for you: one click on its lint hint writes out the columns of the table.

The prefered method is targeting columns explicitly by their names:

```sql title="Select ContactKey and EmailAddress columns"
SELECT
      ContactKey
    , EmailAddress
```

If a column name contains a space, hyphen or is a SQL's reserved keyword, you need to capture it with squared brackets:

```sql {4} title="Let's add another column with whitespace in its name"
SELECT
      ContactKey
    , EmailAddress
    , [External Contact Id]
```

There are also some exceptional cases related to selected [System Data Views](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/) in MCE (Marketing Cloud Engagement), where you need to use an underscore prefix before a name (for example, when taking Subscriber ID from Enterprise Attributes):

```sql title="There are some special column names with an underscore prefix"
SELECT _SubscriberId AS SubscriberId
```

## Aliasing with AS

You can also utilise `SELECT` as a tool to rename the source columns to match your needs in an outcome data extension. It is especially useful when pulling the data from Synchronized Data Extension with names coming from Salesforce custom fields.

```sql {4-5} title="Improve readability and consistency with aliasing"
SELECT
      ContactKey
    , EmailAddress
    , [External Contact Id] AS ExternalContactId
    , Gender__c             AS Gender
```

### Custom values

Use aliases also for passing new values directly from your query. Need to add a custom string to outcome data extension? Or maybe synchronisation timestamp for debugging purposes? You can leverage SQL for it.

```sql {6-7} title="Add custom column aliased 'ImportDate' with a value equal to the UTC of the script execution for each record"
SELECT
      ContactKey
    , EmailAddress
    , [External Contact Id] AS ExternalContactId
    , Gender__c             AS Gender
    , 'Lead'                AS RecordType
    , GETUTCDATE()          AS ImportDate
```

> **Note: You Should Know**
>
> You can even go further by creating new values by leveraging existing data! For example, if you have a first name and last name, you can use SQL to create a FullName column from scratch:
>
> ```sql {4} title="Let's create a concatenated column for easier personalisation"
> SELECT
>       SubscriberKey
>     , EmailAddress
>     , FirstName + ' ' + LastName AS FullName
> ```
>
> It becomes mighty with the [SQL String functions](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/).

## TOP

You can add a `TOP` clause to your `SELECT` statement to limit the number of rows returned by your query.

```sql {1} title="Returns 10 rows"
SELECT TOP 10
      SubscriberKey
    , PreferredChannel
    , IIF(PreferredChannel = 'Email', EmailAddress, MobileNumber) AS PointOfContact
```

### TOP PERCENT

The `TOP` clause is not limited to an integer; you can also ask for a specific per cent of rows with `PERCENT` modifier:

```sql {1}
SELECT TOP 10 PERCENT
      SubscriberKey
    , PreferredChannel
    , IIF(PreferredChannel = 'Email', EmailAddress, MobileNumber) AS PointOfContact
```

The number of rows will be rounded up to the nearest integer (so `TOP 50 PERCENT` from Data Extension with 101 rows will return 51 rows).

### TOP with ORDER BY

The `TOP` clause best practice is to always use it with `ORDER BY`. Only with sorted data, you will understand rows selection logic.

To sort outcomes of your query, add `ORDER BY` at the end - along with column(s) that used for sorting.

```sql {4} title="Top 10% with the lowest Quiz Score"
SELECT TOP 10 PERCENT
      SubscriberKey
    , QuizScore
ORDER BY QuizScore
```

You can control the sort order by applying `ASC` (default) and `DESC` after the column.

```sql {4} title="Top 10% with highest Quiz Score"
SELECT TOP 10 PERCENT
      SubscriberKey
    , QuizScore
ORDER BY QuizScore DESC
```

> **Note: You Should Know**
>
> `ORDER BY` sorts Text fields alphabetically. It might surprise you if you store numbers in such field type, as it will order `10` before `2`.
>
> The best solution is to use the appropriate field type for numbers. However, if for whatever reason you cannot do it, leverage [`CONVERT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#convert):
>
> ```sql {4} title="Top 10% with highest Quiz Score if QuizScore is a Text field"
> SELECT TOP 10 PERCENT
>       SubscriberKey
>     , QuizScore
> ORDER BY CONVERT(INT, QuizScore) DESC
> ```
>
> For example, it will be needed when you `ORDER BY` [`COUNT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#count) within [`GROUP BY`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/#group-by).
>
> `ORDER BY` will also sort dates in MCE alphabetically using month (start with `Apr`, follow up with `Aug` and so on). You can fix it by using [`CONVERT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#convert) to `DATE` (if you to order only by date) or `DATETIME2` (if time is important for ordering as well), just as in previous example.

`ORDER BY` can operate not only on the selected column. You already saw above that you can use expression (even [`CASE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/#conditional-values-with-case)!) to calculate the sorting value, but it's much more flexible.

You can sort using a column not picked in `SELECT`:

```sql {3} title="Top 10% with highest Quiz Score, without returning the score"
SELECT TOP 10 PERCENT
      SubscriberKey
ORDER BY QuizScore DESC
```

You can sort using an [alias](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/#aliasing-with-as) defined in the `SELECT` statement:

```sql {3-4} title="Top 10% with highest Quiz Score, using an alias"
SELECT TOP 10 PERCENT
      SubscriberKey
    , QuizScore AS Points
ORDER BY Points DESC
```

And you can even sort using multiple values - each can have different sorting order.

SQL will sort using the first provided column and then, while maintaining the order of the previous column, will sort again using the next value. Let's jump to an example:

```sql {4-6} title="Top 10% with highest Quiz Score, first to solve"
SELECT TOP 10 PERCENT
      SubscriberKey
    , QuizScore
ORDER BY
      QuizScore DESC
    , QuizFilledDate ASC
```

The query will first sort using QuizScore to find people with the most points. Next, it will apply the second sort on the date of quiz completion. As an outcome, we will have the highest scorers sorted from first to last within each high score.

`TOP` limits the whole result, not each group. Need the best scorers of each quiz, or the latest order of each subscriber? `TOP` cannot do that, but [`ROW_NUMBER`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#row_number) in a subquery can.

### TOP WITH TIES

Sometimes even such complex sorting might not be enough.

For example, let's capture three top scorers of our quiz:

```sql title="Three top scorers"
SELECT TOP 3
      SubscriberKey
    , QuizScore
ORDER BY QuizScore DESC
```

As an outcome, we got:

| SubscriberKey | QuizScore |
| ------------- | --------- |
| XYZ           | 97        |
| ACE           | 97        |
| PIL           | 96        |

However, if we check our Data Extension, we could see more people with the same score:

| SubscriberKey | QuizScore |
| ------------- | --------- |
| XYZ           | 97        |
| ACE           | 97        |
| PIL           | 96        |
| UDO           | 96        |
| SDJ           | 96        |

What can we do to capture everyone with a score good enough for the Top 3 status? `WITH TIES` will help:

```sql title="Despite asking for TOP 3, it will return 5 rows due to ties"
SELECT TOP 3 WITH TIES
      SubscriberKey
    , QuizScore
ORDER BY QuizScore DESC
```

With those two words added after the `TOP` clause, our query will return all rows that match the sorted value in the last row. It, however, means that the number of outcomes is not set in stone, so be sure to prepare your next steps for that uncertainty.

> **Note: You Should Know**
>
> `WITH TIES` modifier doesn't work in [Query Studio 2](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/appexchange-solutions/#query-studio-2), as it did not in the original Query Studio, and produces a syntax error there. However, it works perfectly in Automation Studio Query Activity and in [SQL Studio](https://mateuszdabrowski.pl/sql-studio/), my free SQL editor that runs inside your own MCE account.

### ORDER BY without TOP

Sorted output looks tidy, and it is tempting to end every query with `ORDER BY`. In MCE, a query with `ORDER BY` but no `TOP` fails:

```sql {5} title="❌ ORDER BY without TOP"
SELECT
      SubscriberKey
    , QuizScore
FROM QuizResults
ORDER BY QuizScore DESC
/* Error: The ORDER BY clause is invalid in views, inline functions, derived tables, subqueries, and common table expressions, unless TOP, OFFSET or FOR XML is also specified. */
```

Your query has no derived table - so why the complaint? Because MCE wraps every query in one before it runs it. SQL Server accepts `ORDER BY` inside a derived table only when it decides which rows to keep (as it does with `TOP`).

A Data Extension does not promise any order of its rows, and a sorted result would land there in no particular order anyway. You do not lose anything by it.

Sort when you read the data instead, for example with AMPscript's `LookupOrderedRows` in an email, and keep `ORDER BY` in your queries for picking rows with `TOP`.

Coming from MySQL or PostgreSQL? There, `LIMIT 10` at the end of the query picks the rows. SQL Server does not know it and stops the query with ["Incorrect syntax near 'LIMIT'."](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#incorrect-syntax-near), or near the number when `LIMIT` comes right after the table name (SQL Server then reads `LIMIT` as an alias). Use `TOP 10` after `SELECT` instead.

You may also see `OFFSET 0 ROWS` after the `ORDER BY` suggested as a fix (the error message itself lists `OFFSET`). It runs, and in my test, the rows even came back in that order. However, the Data Extension does not promise it, and the next run or a bigger table can return them in any order.

Together with `FETCH`, `OFFSET` skips rows before it takes them - a better use, and something `TOP` cannot do. Consolation prizes for places 4 to 10 of your quiz?

```sql {8} title="Places 4 to 10 of the quiz"
SELECT
      SubscriberKey
    , QuizScore
FROM QuizResults
ORDER BY
      QuizScore DESC
    , QuizFilledDate ASC
OFFSET 3 ROWS FETCH NEXT 7 ROWS ONLY
```

`OFFSET 3 ROWS` skips the three winners, and `FETCH NEXT 7 ROWS ONLY` takes the next seven. As with `TOP`, a tied score can fall on both sides of the cut-off. End the `ORDER BY` with a column that settles the ties, or use [`RANK`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#rank-and-dense_rank) when tied scores should share a place.

## DISTINCT

The `DISTINCT` clause is the most straightforward deduplication tool.

When added to the `SELECT` statement, it will check all available values and leave unique ones.

```sql {1} title="Unique domains in your database"
SELECT DISTINCT
      Domain
```

It's perfect for single-column deduplication. However, when you apply it to a select with multiple columns, it will leverage all of them for deduplication.

```sql {1} title="One row for each SubscriberKey - Domain pair"
SELECT DISTINCT
      SubscriberKey
    , Domain
```

In the above case, you will get a separate row for each Subscriber Key - Domain pair. It means that you might receive multiple rows with the same Subscriber Key (but each with a different Domain). And you will undoubtedly see numerous rows with the same domain (but each with a different Subscriber key).

The same happens after a [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) - it usually adds a column that differs on every row, like the date of each open. Need one row per Subscriber Key, with the other columns taken from a row you choose (the latest one)? `DISTINCT` cannot do that, but [`ROW_NUMBER`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/#row_number) can.

### DISTINCT with TOP

You can use both `DISTINCT` and `TOP` in the same query.

```sql {1}
SELECT DISTINCT TOP 10 PERCENT
      Domain
ORDER BY Domain
```

SQL will first deduplicate the results using `DISTINCT` and then limit output with `TOP`.

> **Note: You Should Know**
>
> There is an important exception from stadard rules if you are using `DISTINCT` and `ORDER BY` in the same query. You have to add all columns used for sorting to the `SELECT`, which might have painful impact on your deduplication rules.

## Table Prefixes

Additional elements that you will be using in many of your queries are table prefixes for selecting columns from multiple joined Data Extensions.

```sql
SELECT
      _Subscriber.SubscriberKey
    , _EnterpriseAttribute.LastName
```

I'm covering this topic in-depth in [`JOIN` statement documentation](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#table-name-prefix).

## Flow control

Despite official [MCE SQL documentation](https://help.salesforce.com/articleView?id=mc_as_sql_reference.htm\&type=5) stating that it supports the `IF` constructs, I could not make it work.

## Variables & Functions

Unfortunately, MCE SQL does not support variables.

Fortunately, it does support (selected) functions. Learn more about them in MCE SQL Functions documentation pages related to [Strings](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-string-functions/), [Dates](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/), [Numbers](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-numeric-functions/), [Conversion](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/), [Aggregation](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions/), [`CASE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/) and [`LIKE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-like/).
