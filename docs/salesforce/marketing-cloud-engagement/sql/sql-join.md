# MCE SQL Join

> Data Extensions. System Data Views. With the JOIN statement, use one query to rule them all. JOIN types, UNION, INTERSECT, EXCEPT and a cheat sheet.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-14  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

Data Extensions. System Data Views. With the JOIN statement, use one query to rule them all.

There are cases where all you need is to pull (and maybe transform) data [`FROM`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-from/) a single Data Extension. But the real magic of SQL in Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) is visible when you need to combine information from multiple data points. Here comes the `JOIN` statement.

```sql {6-7} title="Check who opened the email and when by querying the _Open System Data View"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , o.EventDate AS OpenDate
FROM WelcomeCampaignSegment AS wel
    INNER JOIN _Open        AS o
        ON o.SubscriberKey = wel.SubscriberKey
```

Let's dive in the details of what you see above.

## JOIN Types

In the example above, you can see the `JOIN` word. There are many `JOIN` statement types available in SQL. The appropriate joining will allow you to segment your records precisely the way you want and without the need for extensive [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) clauses. Understanding differences between various types and using the correct one for the task at hand will make your code shorter, easier to read and optimised. Let's check what is in the quiver:

### Inner Join

The most straightforward join is `INNER JOIN`. It takes records from the first table (`Welcome-Campaign-Segment` Data Extension in the above example) and the second table (`_Open` System Data View in this case) to output records available in both of them (based on selected relation).

In our query, it will be contacts that are in the Data Extension and at the same time have some email opens in `_Open` System Data View. It will ignore all contacts that are not visible in the `_Open` System Data View, and all the email opens that are not related to contacts in the `Welcome-Campaign-Segment` Data Extension.

Of course, this query in its current state is not perfect and could output wrong results (like tracked opens for the contacts from our Data Extension, but coming from the entirely different campaign) as it doesn't limit the scope to just one campaign or Job.

```sql {6-7}
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , o.EventDate AS OpenDate
FROM WelcomeCampaignSegment AS wel
    INNER JOIN _Open        AS o
        ON o.SubscriberKey = wel.SubscriberKey
```

![A Venn diagram of two overlapping circles, the WelcomeCampaignSegment Data Extension on the left and the \_Open System Data View on the right. Only the overlap is highlighted, as INNER JOIN keeps only the contacts with a match in both.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-inner-light.webp)

Diagram: INNER JOIN returns only the contacts from WelcomeCampaignSegment that have an open in \_Open. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.NVJdi8IwEPwrZX1NS6snah4OtOeJghUU9OEsUjR39qixWj-R_ndnk_Yp7GR3MjPZF91IBoISHBR4Ld_zSdAnS4mi4dyZzMaRdFYq2x4PKkwOeZL-6YUy2-cgJmczy5XGCKtPztt9ekGs17MCVKU65ehrSyN-PCT5YyWY7cuUayy4xSlz_4-pdrEvUK75Gy3z7tdbAkOVM8GD5Icv6MkHTBSM3VEwuCfZNOg3jHUFMZeVQMwNikJdCqMgA1ZZW-va3Lq2h84pGhrBV6cV9hCWHagNm7vBsB02-1TGwpAzLVndcRmX5Rs)

When using `INNER JOIN`, you can write just the word `JOIN`, as in the first example, to have the same result. However, it is best practice to state this type explicitly by writing the full name. It makes it easier to differentiate from the following types of `JOIN`.

### Left and Right Joins

The following joins are `LEFT JOIN` (also known as LEFT OUTER JOIN) and `RIGHT JOIN` (also known as RIGHT OUTER JOIN). Instead of limiting the output to records available in both tables, they take complete data from one table and append the additional information from the second one (if it is available).

`LEFT JOIN` will take complete data of the first table (in our example, Data Extension selected by `FROM`) and extend it with information from the second one (`_Open` System Data View joined with `LEFT JOIN`).

![A Venn diagram of two overlapping circles, the WelcomeCampaignSegment Data Extension on the left and the \_Open System Data View on the right. The whole left circle is highlighted, overlap included, as LEFT JOIN keeps every contact from the Data Extension.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-left-light.webp)

Diagram: LEFT JOIN returns every contact from WelcomeCampaignSegment, with the open data where \_Open has a match. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.NVLLbsIwEPyVaHu1owSooD4g0fBQqwKHVuUAURWBgSBjUhJeqvLvnXWS02rHu-OZ0f7RlVQoKEGh0G8HfkCC-mg-RuMv733-NlPeQpv16aij5Jgl6c5-and8HlLyfuaZtthg8cl5vU8LpHo5a0B1qFNOvnE04b8jUstKgTs-o6VzIPNfIw-n1Eqci5VGb4uaeLP1vwGhy3j_TqoTCHpwgYWcsRsaBvekWg4dw1ZPEFNVCoipQZHrIncCDLDa2co23laNO0xOMfAUDrvt6AVRVQuNX_f2OnqOWgMqY-HImZac7LiMy_If)

You can go the other way around with `RIGHT JOIN` (in our example, it would output everything in `_Open` System Data View and append to it the data from the Data Extension - not that useful).

![A Venn diagram of two overlapping circles, the WelcomeCampaignSegment Data Extension on the left and the \_Open System Data View on the right. The whole right circle is highlighted, overlap included, as RIGHT JOIN keeps every open from the System Data View.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-right-light.webp)

Diagram: RIGHT JOIN returns every open from \_Open, with the contact data where WelcomeCampaignSegment has a match. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.NVJdb4JAEPwrZPt6R8CP2N6DSYvVaqIm1ehDJQ3Rq9DgiYC2TcN_d_aAp83O7c7NTPafbqR8QREK-W7Xcz0SNETzPp28rZ3ZcrpQzlan-_NJB9Epi5KjWWl7fQ5icj6XmTZYYfVRvo-TErFecw2oSXXO0beWJvx5QOqjlmCvL9XSWpDFJZXf58RI3IuReXKMy4b58OVugKHLmOCXVM8T9McFJgrGftAwGJPqWHQMY4-CmKuWQMwNikKXhVWQAmus7Uxrbtfaw-QcAw_-aNANnhBWvdAatm8vr_2g80xVKCw501KtO6zCqroD)

```sql {6-7} title="The same query, but this time joined with LEFT JOIN"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , o.EventDate AS OpenDate
FROM WelcomeCampaignSegment AS wel
    LEFT JOIN _Open         AS o
        ON o.SubscriberKey = wel.SubscriberKey
```

As you can see, the only thing we changed in the above query is the type of `JOIN`. This simple change will alter our outcomes to show a complete list of all Subscriber Keys and Email Addresses from `Welcome-Campaign-Segment` Data Extension with the email open date for those contacts who engaged with the communication. Unengaged ones would have `null` values in the `OpenDate` column. Again, it is not a proper way of building such a report. There will be the ready-to-use snippet at the bottom.

Due to the similarity of `LEFT JOIN` and `RIGHT JOIN`, I highly recommend choosing one type and use it consistently to lower the risk of an error.

### Full Join

The last classic SQL `JOIN` is the `FULL JOIN` (also known as `FULL OUTER JOIN`) that allows you to get data from both sources.

In our example, it would mean all contacts from `Welcome-Campaign-Segment` Data Extension and all records from `_Open` System Data View, with `null` values in the columns without a match. Contacts that did not open and tracked opens nor related to contacts available in the Data Extension we selected.

```sql {6-7} title="Not a best use case for the FULL JOIN"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , o.EventDate AS OpenDate
FROM WelcomeCampaignSegment AS wel
    FULL JOIN _Open         AS o
        ON o.SubscriberKey = wel.SubscriberKey
```

![A Venn diagram of two overlapping circles, the WelcomeCampaignSegment Data Extension on the left and the \_Open System Data View on the right. Both circles are highlighted in full, as FULL JOIN keeps the rows of both sources.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-full-light.webp)

Diagram: FULL JOIN returns all rows of WelcomeCampaignSegment and \_Open, with null values where a row has no match. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.NZJJD4IwEIX_ChmvLQGXqD2YKC7RuByMelBiCBbF1IriGsN_d6bAqemj83jfy_zgBcJlEOABrl1zbAcYdAh7NZ1ak8V4LqyNVOH1Ir3gkgTxUS-lWT4LW7L2i0RqnKDwwT08xQ9s9XmXKBWlzqj5kmhE__ZAbPMEZvmU5IaApzfFz9dYc1wXzaOnUoXxIbLXKOEtofkPiLrD4EsHIqSkvfFC4glE1ahDxGoxIKs8AZA1WqTykZoACrWCbKdLtl1Jhy9n-KDi9ps1r41V5QMlr_nWGzS8ahcynxlzsgUT28_8LPsD)

`FULL JOIN` is an excellent tool when you, for example, want to create a master segment from multiple smaller ones. Another use case - checking multiple tracking data points with a clear view which are missing (for example, which users have a tracked email click without open and vice versa).

### Excluding Joins

**Excluding joins are not a separate type of `JOIN`. Each of them is a `LEFT`, `RIGHT` or `FULL JOIN` with a `WHERE` clause that keeps only the records without a match.**

Why do you need them? Because many segments are defined by who you leave out (contacts who did not open the email, subscribers without a purchase, records missing from your master Data Extension). The outer join keeps the records of one source and fills the columns of the other with `null` wherever it finds no match. The `WHERE` clause then keeps only those records by checking the key of the joined source with `IS NULL`.

**LEFT EXCLUDING JOIN** is the one you will write most often. It returns the records of the first source without a match in the second one. For example, all contacts from `Welcome-Campaign-Segment` Data Extension that did not open the email:

```sql {5-7} title="Contacts from the Data Extension without a single open"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
FROM WelcomeCampaignSegment AS wel
    LEFT JOIN _Open         AS o
        ON o.SubscriberKey = wel.SubscriberKey
WHERE o.SubscriberKey IS NULL
```

![A Venn diagram of two overlapping circles, the WelcomeCampaignSegment Data Extension on the left and the \_Open System Data View on the right. Only the part of the left circle outside the overlap is highlighted, as the WHERE clause drops every contact with a match in \_Open.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-left-excluding-light.webp)

Diagram: LEFT EXCLUDING JOIN returns only the contacts from WelcomeCampaignSegment with no open in \_Open. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.NVNdT8JAEPwrl_W117SgQftgoqWQaikPgJqIMU05bM3R1n4IxPDfne1H7uGyc3uzO3tzf_RLjm1QhI1sc2yZFhl0jyDwZmvhvbnBZuqHc_G09ENHvCod5wflRociSr-ylWptKI5pneRNLT6Xhcpwn6VEZZykNWbclApQP-IFv8Ogb86duOS8d_20VtRKtnpk9aPld55mEubJpFb7WqpTrJsdP1RXYrc3X3CIqGCmEznXlkFn3iCtYuyIgMGEnNGE0Rnk3hrEpF0vxEVAUam6alvRwHqd22xQuh20InOBhCt7Ohm7dxhhd2FQ3p49ejfu6IEuH0ZLzrTEAgjAMVGYB9dZIzU38a-quExhjGd1Fv5KhJsgAFE_UjYIiLAu_w)

Notice that the query no longer selects `o.EventDate`. It would be `null` in every record - those contacts have no open to take the date from.

Which column should the `WHERE` clause check? The one you join on (`o.SubscriberKey` here), as it has a value in every matched record. If you check an optional column instead, like a `MobilePhone` field of a joined Data Extension, the query also returns the contacts whose match left that field empty.

> **Note: You Should Know**
>
> As written, the query leaves out every contact who opened any email. To get the contacts who did not open one particular send, filter `_Open` in the `ON` clause:
>
> ```sql {7} title="Contacts who did not open one particular send"
> SELECT
>       wel.SubscriberKey
>     , wel.EmailAddress
> FROM WelcomeCampaignSegment AS wel
>     LEFT JOIN _Open         AS o
>         ON o.SubscriberKey = wel.SubscriberKey
>         AND o.JobID = 123456
> WHERE o.SubscriberKey IS NULL
> ```
>
> If you move the `JobID` condition to the `WHERE` clause, the query returns nothing. A contact who did not open the email has `null` in every `_Open` column, `o.JobID` included, and fails `o.JobID = 123456`. A contact who opened it has a value in `o.SubscriberKey` and fails the `IS NULL` check. Nobody passes both.

**RIGHT EXCLUDING JOIN** works the same way from the other side. It returns the records of the second source without a match in the first one, with the `IS NULL` check on the key of the first source. As with `RIGHT JOIN`, I recommend swapping the sources and writing a `LEFT EXCLUDING JOIN` instead - every exclusion in your queries then reads in the same direction.

**FULL EXCLUDING JOIN** returns the records of both sources that have no match in the other one. Perfect for checking what changed between two versions of the same list. For example, compare your November and December newsletter segments to see how Black Friday and Christmas changed your audience. Contacts found only in December joined the segment, and contacts found only in November left it:

```sql {8-12} title="Who joined and who left the newsletter segment between November and December"
SELECT
      COALESCE(nov.SubscriberKey, dcm.SubscriberKey)    AS SubscriberKey
    , CASE
        WHEN nov.SubscriberKey IS NULL THEN 'Joined'
        ELSE 'Left'
      END                                               AS SegmentChange
FROM NovemberNewsletterSegment          AS nov
    FULL JOIN DecemberNewsletterSegment AS dcm
        ON dcm.SubscriberKey = nov.SubscriberKey
WHERE
    nov.SubscriberKey IS NULL
    OR dcm.SubscriberKey IS NULL
```

![A Venn diagram of two overlapping circles, the NovemberNewsletterSegment Data Extension on the left and DecemberNewsletterSegment on the right. Both circles are highlighted except for their overlap, as the WHERE clause drops every contact found in both.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-full-excluding-light.webp)

Diagram: FULL EXCLUDING JOIN returns the contacts who are in only one of NovemberNewsletterSegment and DecemberNewsletterSegment. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.fVNNT4NAEP0rm_EKpLSaKgeTFmqDUkisNSbWA4ElYNZFWT5KTP-7M0sbLo3hsJmZ3TfvvRl-oQXHNiDGA2xrNrEmYMA9yd4FAVu9ucHO88M1e4z80GFh2XISEfJOCV7XvNpyvYkMLWMeTy5XEZLUxVWSFzXa3lQcUyfXNzSas-Q1kXPBeR8o6u0U3NQSTfUjzM-ykCbukzSzRgiTHxLRpDS7oUWaWa9YxOibkA7gXE8M6OlAtYpyHQaUzMGZzin7gA7cGkCgAxegJgiheK00FUHTO0nfy1HeXo4CN3jnyvbmM_cOjR3enA35981ydeNOF3D8MHRf6gikDTDR5RytIgoveFWWrYX_oUqqAkGfeM_8LQtpTtEzS5Ovy0XsE8s-yjRMV9R52ZBTC81yjJfIQH_HPw)

Each record comes back with `null` in the columns of the source it is missing from, and the Subscriber Key has to come from whichever side has it. The [`COALESCE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#coalesce) matters here. Select just `nov.SubscriberKey`, and every contact who joined in December gets an empty key. If the target Data Extension uses it as the Primary Key, that fails the whole run (see [Cannot Insert a NULL Value](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#cannot-insert-a-null-value)).

You can get the same Subscriber Keys as with a `LEFT EXCLUDING JOIN` from [`EXCEPT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#except). But the join gives you more control. It matches on the `ON` clause alone and lets you select any column of the first source. `EXCEPT` compares every column you select - both queries need the same ones.

### Self-join

Then there is Self-join. It is not a separate type of `JOIN` statement but rather a specific use case for the above types. It joins the table to itself. Useful when you have columns in your data extension that point to other columns in the same extension.

A use case I can think of in the world of Salesforce Marketing Cloud Engagement could be, for example, a Data Extension that stores product categories and subcategories.

Input Data Extension:

| CategoryName  | CategoryID | ParentCategoryID |
| ------------- | ---------- | ---------------- |
| Wristwatches  | 1          |                  |
| Diver Watches | 2          | 1                |
| Pilot Watches | 3          | 1                |

In such a scenario, you can use Self-join to build a more readable table that might be useful for personalisation:

```sql {5-6} title="Self-join using INNER JOIN will output only categories that have a parent category"
SELECT
      c.CategoryName    AS Category
    , pc.CategoryName   AS ParentCategory
FROM WristwatchesDE             AS c
    INNER JOIN WristwatchesDE   AS pc
        ON c.ParentCategoryID = pc.CategoryID
```

Output Data Extension:

| Category      | ParentCategory |
| ------------- | -------------- |
| Diver Watches | Wristwatches   |
| Pilot Watches | Wristwatches   |

Another use case? You might have a product table for your e-commerce wherein one column store recommended products that are often purchased together. To personalise an email with such offers, self-join on that column would be perfect.

You won't be using Self-join a lot, but it might be a colossal timesaver when needed.

> **Note: You Should Know**
>
> Self-join might be the perfect tool for working with data coming from Salesforce through Marketing Cloud Connect to Synchronized Data Extensions.
>
> Very often, you might encounter Accounts that are related to another Account. This hierarchical structure uses the ParentId field. You can flatten this relationship for use in personalisation and journeys with self-join.
>
> ```sql {8-12} title="Flattening three levels of Salesforce Account hierarchy"
> SELECT
>       a1.Id     AS Level1AccountId
>     , a1.Name   AS Level1AccountName
>     , a2.Id     AS Level2AccountId
>     , a2.Name   AS Level2AccountName
>     , a3.Id     AS Level3AccountId
>     , a3.Name   AS Level3AccountName
> FROM Account_Salesforce             AS a1
>     LEFT JOIN Account_Salesforce    AS a2
>         ON a2.Id = a1.ParentId
>     LEFT JOIN Account_Salesforce    AS a3
>         ON a3.Id = a2.ParentId
> ```

Thinking about how much easier it would be with a neat visual cheat sheet? Perfect - I prepared one for you [at the bottom](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#mce-sql-join-cheat-sheet) :)

## Joining ON

I was writing a lot about the various `JOIN` statements, but there is also the `ON` element. We use it to define the relationship between the joined data sources. It tells the query which value it should consider to decide whether the record is available in both columns.

In our example, we used `ON wel.SubscriberKey = o.SubscriberKey` that takes the SubscriberKey from the Data Extension and the System Data View and matches the rows based on it. You can use any other but always think about edge cases. Is the email address always unique? It is a very similar experience to what you do in the MCE (Marketing Cloud Engagement) Data Designer.

This column does not have to be the Primary Key of the Data Extension or System Data View. You can select any as long as its values have a match in the second source.

You can also add a bit of logic to it by leveraging `AND`/`OR` statements. It is handy when either:

1. You are not sure which column will have a match. For example, you have separate columns for 15 characters Salesforce ID and 18 characters one and want to match on either one.
2. You want to match multiple criteria. For example, not only the `EmailAddress` field but also `LastName` to cover shared email address.
3. You want to join more than two data sources together using convoluted logic. You will find an example soon in the [Multiple Various Joins](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#multiple-various-joins) section.

> **Note: You Should Know**
>
> You are not limited to the simple `ON ColumnA = ColumnB`. If needed, you can go for more dynamic joins that leverage SQL functions:
>
> ```sql {7} title="Joining on a normalised phone number from Data View and potentially prefixed phone of Data Extension"
> SELECT
>       wel.SubscriberKey
>     , sms.OptInStatusID
>     , sms.OptOutStatusID
> FROM WelcomeCampaignSegment         AS wel
>     LEFT JOIN _SMSSubscriptionLog   AS sms
>         ON sms.MobileNumber LIKE CONCAT('%', wel.MobilePhone)
> ```
>
> Remember that such an approach will have a significant impact on performance.

## Table Name Prefix

When you are joining multiple data sources with columns of the same name, you will have to tell the SQL from which source you select each column. You can do it by using the table name prefix before the column name:

```sql title="Example of SQL with full table name prefixes"
SELECT
      _Sent.SubscriberKey
    , _Job.EmailName
FROM _Sent
    LEFT JOIN _Job
        ON _Job.JobID = _Sent.JobID
```

However, you probably saw in the previous examples that there is another way. You don't have to write the full name of the data source every time. You can leverage aliases just as with columns to make it shorter:

```sql title="Example of SQL with aliased table name prefixes"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , o.EventDate AS OpenDate
FROM WelcomeCampaignSegment AS wel
    INNER JOIN _Open        AS o
        ON o.SubscriberKey = wel.SubscriberKey
```

All you need to do is write your alias after a data source name. For readability purposes, I recommend using the `AS` keyword between. Now you can leverage the shortened name to prefix the selected columns. It's instrumental when pulling data from multiple Data Extensions.

Using table name prefixes is not always required (for example, when the two sources you `JOIN` don't have any columns of the same name). You might see some examples without it. However, it is best practice to leverage this feature for consistency, readability and to avoid [ambiguous column errors](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#ambiguous-column-name).

## Multiple Joins

Joining two tables is just the beginning. Working with multiple columns can be much more mind-boggling, and in some cases taking paper and pencil to draw some [Venn Diagrams](https://en.wikipedia.org/wiki/Venn_diagram) can make a huge difference. Let's check some of the most popular use cases.

> **Note: You Should Know**
>
> Order of joining the tables is always important, but it is crucial with multi-table JOINs as it can have enormous impact on the final outcome:
>
> ![Example diagram of a three table INNER > LEFT JOIN](https://mateuszdabrowski.pl/img/article/article-image-sql-join-inner-left-join.png)
>
> ![Example diagram of a three table INNER > LEFT JOIN with reversed order of second and third table](https://mateuszdabrowski.pl/img/article/article-image-sql-join-inner-left-join-reversed.png)
>
> As you can see, changing the order of second and third table creates significantly different outcome. And there is more - based on what you use in the [`ON`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#joining-on), the order might also impact to which records enriching data is applied.
>
> For example, if you enrich data with the first joined table and then add some new records with the another - only the records from the initial table will be enriched. The ones added in last step will not have this added context. Changing order of [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types)s can solve it.

### Multiple Inner Joins

In many cases, you will want to get a segment of people who simultaneously fulfil multiple requirements. For example, contacts that were part of three different ToFu campaigns related to a particular product. Such data might make an ideal audience for your next campaign further down in the marketing funnel. For such a scenario, you will use multiple `INNER JOIN` statements chained in one query:

```sql {6-10} title="Contacts used for three different ToFu campaigns that are ready for a MoFu campaign"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , nsl.PhoneNumber
    , ebo.EbookName
FROM WelcomeCampaignSegment                     AS wel
    INNER JOIN NewsletterPromoCampaignSegment   AS nsl
        ON nsl.SubscriberKey = wel.SubscriberKey
    INNER JOIN EbookDownloadCampaignSegment     AS ebo
        ON ebo.SubscriberKey = wel.SubscriberKey
```

![A Venn diagram of three overlapping circles for WelcomeCampaignSegment, NewsletterPromoCampaignSegment and EbookDownloadCampaignSegment. Only the centre, where all three overlap, is highlighted, as both INNER JOINs keep only the contacts with a match.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-multiple-inner-light.webp)

Diagram: two INNER JOINs return only the contacts that are in all three Data Extensions. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.fVJNT4NAEP0rZLwCAWqtcjBBikaTUqOJHkoPSEdBl11kV9GY_ndn2FZvDYfHvtk3H2_nBz4hDl0oCSD0J4EfgAvn3EqeZ3fOzfI6d53__9gxdY_oVGXblc2LdDSOm6hJxQOUfVU3hpz96JGonbELdn8_1RXXTyFe2S7GBRTojVN4-l14r6qRHq2M9Mh303QclPyktsTm2X-gIJ06zvQF8XHgwjcDDaSZG-jAZE0YMXtJQ566wEltL8BFKAUDSVawr2BxbSNLyaGE6IQpjUaPfQtK8IiiUi0WMt1ZUch76wVdX9CFo3A-m6Rn5LIV5DhogcZgX8jbXrXqgPQim6ZR8ifNnpR6K-RcDVKocnNIeDKNkhls1_RtfwE)

This SQL will only give you those contacts that were in all three Data Extensions.

### Multiple Left Joins

Another huge group of cases you might encounter are queries with multiple `LEFT JOIN` statements. They are great when you want to extend the data for your main data source with multiple other data points without losing records that do not have a match. Awesome for building a segment for a campaign from Data Extensions with extensive personalisation:

```sql {7-11} title="To the list of contacts, add the product details we want to use in the email content along with a special offer description"
SELECT
      up.SubscriberKey
    , up.EmailAddress
    , prod.ProductName
    , prod.ProductPrice
    , promo.Offer
FROM UpSellCampaignSegment          AS up
    LEFT JOIN ProductDetailsList    AS prod
        ON prod.ProductId = up.OfferedProduct
    LEFT JOIN CustomOfferList       AS promo
        ON promo.PromotionId = up.OfferedPromotion
```

![A Venn diagram of three overlapping circles for UpSellCampaignSegment, ProductDetailsList and CustomOfferList. The whole UpSellCampaignSegment circle is highlighted, as both LEFT JOINs keep every contact and add product and offer data where they find a match. The overlap of the two lists outside that circle stays plain, as they are joined only through the contacts.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-multiple-left-light.webp)

Diagram: two LEFT JOINs return every contact from UpSellCampaignSegment, with product details and offers where they match. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.XVRNT8JAEP0rm_HaJW0R0R5MagGjAUuCeqEcGthKzbJUthWN4b_7pos9mD3MzpvZ-Xgz2R_6pCjwKIegoNf3ez55dAtlOp48i8f04ckT3TUSTSWt0lpY1S6gOJb1VmAxNs26FhsF7rUVoE_siwJTRCxuKz-st2UNvpuDAnSme8Yz-ev1nqtKKFq62tq11Eq2vUn7oeX7vjQSi2QkplGXmKnUqqjPGTZF7xU2aBUH-qLo0vfomwW6tIwdoTC4hQwZnaDza484piuFOAdCsMCTJZ0TtGLl8NSwIQYaM2RVbduiNZ6_VAtwk5kk31V5-WYys3A0wXsG-0UwGvaTG_Du_OeOt8yMHHGZmZa2c74bD5Iw7pyTBr_DLjMpE_vP82oQxkM6rXBOvw)

Notice that we joined additional Data Extensions on different columns in this case. What is more, we don't need to `SELECT` those columns to filter on them. Thanks to using `LEFT JOIN` instead of `INNER JOIN`, this query will return to us also contacts that do not have any custom offer applied (we can hide appropriate content block with personalisation for them).

### Multiple Various Joins

You are not limited to just one type of join when creating your query. You can mix and match different types of joins to extract precisely the data you need. However, the more complexity you add (either by the number of sources or by the number of various joins), the more recommended drawing the [Venn Diagrams](https://en.wikipedia.org/wiki/Venn_diagram) will be.

```sql {7-11} title="Same query as above, but this time with a mix of INNER JOIN and LEFT JOIN"
SELECT
      up.SubscriberKey
    , up.EmailAddress
    , prod.ProductName
    , prod.ProductPrice
    , promo.Offer
FROM UpSellCampaignSegment          AS up
    INNER JOIN ProductDetailsList   AS prod
        ON prod.ProductId = up.OfferedProduct
    LEFT JOIN CustomOfferList       AS promo
        ON promo.PromotionId = up.OfferedPromotion
```

![A Venn diagram of three overlapping circles for UpSellCampaignSegment, ProductDetailsList and CustomOfferList. Only the overlap of UpSellCampaignSegment and ProductDetailsList is highlighted, its part inside CustomOfferList included, as the INNER JOIN keeps the contacts with a matching product and the LEFT JOIN then adds an offer where it finds one.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-multiple-various-light.webp)

Diagram: INNER JOIN, then LEFT JOIN, returns the contacts with a matching product, with an offer where one matches. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.XVRNT8MwDP0rkbk20z4Ygx6QStch0D4QAy7rDtWasqAsK0u7gdD-O88N2wHl4OTZceznp_zQnsJOQBkMdVq9dqtNAd1yKdNp8iweZw_TQIyT0UuzDUVdSqeMEU41ChQHXa0FlJHXq0rkCuQbJ8Cf2BYFxohk3Fe2W611BcLrnQL0x_eEh3Jq9p7Liilc-OIaXRolm-ak-zTyY6uthJKsxDgqjaHKfbbT2_r0SF603uDGqeRcXxRetgP6ZoNOHWMHHBhcw3YZHaH764A4ra-G-BmkYIMrC9KW1RSQUUVFS--YWfZEQCOGnKpcU7jB_ddyDn5SG2ebMtPvNrVzTxWiJ_BfdIaDXnwD8n38k-cutUNPXmrH2p2D75J-3I3OwXGNL2KT2hmT-y_yqt-NBnRcYh1_AQ)

In the example above, we took the same query as for the Multiple Left Joins, but we changed the first `JOIN` type to `INNER`. What is the impact? This time, we will get only those contacts from `Up-Sell-Campaign-Segment` that have a matching product in `Product-Details-List` and only then we would extend them with optional information about the custom offer.

This approach might be better for our needs, as we would be sure that all contacts have available data for Product Name and Product Price. A great way to make our content better and more comfortable to create.

How complex can a `JOIN` can get? Very. You will encounter such monstrosities, especially in the world of reporting queries that require information from multiple System Data Views - for example, when you want to [debug your email sends](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/).

One thing to remember - the more complex query you create, the more error-prone it is and the closer you are to the 30 minutes AutoKill limit for the query execution. Always minimise your query to only the data you truly need.

## UNION

Apart from the `JOIN`, a `UNION` operator also serves a similar purpose. It concatenates the outcomes of multiple [`SELECT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/) statements.

```sql {6} title="Group subscribers from two Data Extensions"
SELECT
      jan.SubscriberKey
    , jan.EmailAddress
FROM JanuaryEventParticipants AS jan

UNION

SELECT
      feb.SubscriberKey
    , feb.EmailAddress
FROM FebruaryEventParticipantsSegment AS feb
```

![A Venn diagram of two overlapping ellipses, the JanuaryEventParticipants Data Extension on the left and FebruaryEventParticipantsSegment on the right. Both ellipses are highlighted in full, overlap included, as UNION returns the rows of both queries.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-union-light.webp)

Diagram: UNION returns the subscribers of both JanuaryEventParticipants and FebruaryEventParticipantsSegment, with duplicate rows removed. [Open in Diagramforce](https://diagramforce.com/#diagram=v3.bVLBTgIxEP2VzXBtN13QKD2QLKsYTIADgYvLoWgRzKZAy6KE9N-daTXuJp6683bm9b03vcIZZMZA4QFZ2hOpAAYDLBbT8Wwqk2dlamUvYYWNx-ISzCgZ6bX99-9cx_fJgitlX7e7E8ZdW43QT9oTWsmv1ScSVYB8idICVaV5sMbdseIf-53heI3htaFsI_PbJl0ihtWBCL5A3ggGFzrQnCPsEwsCtyC7AR2h4XsGxBUlwP6sbaUODmmcPrmgokK86b00TX_YOcGGTvZw1yv6GGQcaOXRnijNXyZhdPh4W3Rz8CsGVr-jpaC2rIUQWU6fG1JmaEn5sF3Hphbo_cr7bw)

As you can see in the above example, the `UNION` doesn't require any relationship between the two queries. There is no [`ON` element](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#joining-on). On the other hand, the `UNION` cannot add any new columns.

`UNION` works only if:

1. Both queries have the same number of columns.
2. Both queries have the same order of columns.
3. Columns in both queries have the same data types.

The names do not have to be the same. You don't even have to add aliases for static values. However, it is best practice to match the aliases across all queries for readability purposes.

To simplify the difference between `JOIN` and `UNION`:

- If you want to add columns - use `JOIN`.
- If you want to add rows - use `UNION`.
- If you want to add both - use both (or [`FULL JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#full-join))

> **Note: You Should Know**
>
> By default, the `UNION` will ignore duplicates. If you want to keep them, use `UNION ALL`.
>
> ```sql {6} title="Group subscribers from two Data Extensions"
> SELECT
>       jan.SubscriberKey
>     , jan.EmailAddress
> FROM JanuaryEventParticipants AS jan
>
> UNION ALL
>
> SELECT
>       feb.SubscriberKey
>     , feb.EmailAddress
> FROM FebruaryEventParticipantsSegment AS feb
> ```
>
> Keep in mind that you will see the duplicates only if the target Data Extension doesn't have Primary Key defined on the duplicated value. Otherwise, the data action decides. Overwrite keeps one of the rows for each key, but Append fails the whole run with a [duplicate key error](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#violation-of-primary-key-constraint). Update keeps one row for a key the target already holds and fails on a new one.

The obvious use case for `UNION` is gathering subscribers from multiple Data Extensions to build a master segment.

There is, however, another use case that I find perfect for `UNION` - attaching Seedlists.

If you are using a deliverability monitoring suite, you probably are using seedlist. If not - a seedlist is a list of bot email addresses used to estimate your communication inbox placement.

In most cases, you will store your seedlist in a separate Data Extension and will have only Email Address and fake Subscriber Key columns filled in. How to push them quickly into your segment? With `UNION`, of course:

```sql {8} title="Append Seedlist to your Segment"
SELECT
      wel.SubscriberKey
    , wel.EmailAddress
    , wel.FirstName
    , wel.Interest
FROM WelcomeCampaignSegment AS wel

UNION

SELECT
      sl.SubscriberKey
    , sl.EmailAddress
    , 'Seed'        AS FirstName
    , 'Estimating'  AS Interest
FROM Seedlist AS sl
```

In the example above, we add the Seedlist to the master segment and provide static value placeholders for columns used in personalisation.

> **Note: You Should Know**
>
> You can mix and match `JOIN` and `UNION` to create your perfect segment. And even add arbitrary data without a [`FROM`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-from/).
>
> ```sql {10,19} title="AutoKill is the limit of your imagination"
> SELECT
>       wel.SubscriberKey
>     , wel.EmailAddress
>     , wel.FirstName
>     , i.Interest
> FROM WelcomeCampaignSegment         AS wel
>     LEFT JOIN InterestsDataPoint    AS i
>         ON i.SubscriberKey = wel.SubscriberKey
>
> UNION
>
> SELECT
>       sl.SubscriberKey
>     , sl.EmailAddress
>     , 'Seed'        AS FirstName
>     , 'Estimating'  AS Interest
> FROM Seedlist AS sl
>
> UNION ALL
>
> SELECT
>       '123456789987654321'  AS SubscriberKey
>     , 'sales@company.com'   AS EmailAddress
>     , 'SalesDepartment'     AS FirstName
>     , 'Leads'               AS Interest
> ```

## INTERSECT

The `INTERSECT` operator is very similar in usage to [`UNION`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union), but instead of concatenating outcomes, it outputs only those that exist in both queries.

```sql {4} title="Let's check who converted from our Black Friday promotion"
SELECT bf.SubscriberKey
FROM BlackFridayPromoSegment AS bf

INTERSECT

SELECT p.SubscriberKey
FROM PurchasesDataPoint AS p
```

![A Venn diagram of two overlapping ellipses, the BlackFridayPromoSegment Data Extension on the left and PurchasesDataPoint on the right. Only the overlap is highlighted, as INTERSECT returns only the rows that both queries return.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-intersect-light.webp)

Diagram: INTERSECT returns only the subscribers that are in both BlackFridayPromoSegment and PurchasesDataPoint. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.TVLLTsMwEPyVaLk6UdKCgBwqNSHlVBTRigvpwWpdGjBOsUOhQv53Zp3yuNjyaD2amZ0vOlCeCZK4KEvGaZKSoAlLuVtW94uqXOZRoeX6ZWbbjTzWtnvtFiq0L0JMUY04dtIpx6HWXYtFi2BFAm97ZPxuFaBTxHPew4-_W1ZSUv446AlV1CoOfmL3puNn8MUoD2yYHqXgjQ3sm23yAByvPZN8Un6eCjryBVeOsQ88GNxRPgroDE6vBDHfIIO6g7Ja7h1onOpdUKJ5J3-GGxMsN-ZkGqNzTJxlN5fj8hoRDj9-Y2jM_yDCaFFdlKMp-ZUgq55QjCBvWvC5ZRWGvPcr778B)

As with [`UNION`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union), `INTERSECT` works only if:

1. Both queries have the same number of columns.
2. Both queries have the same order of columns.
3. Columns in both queries have the same data types.

The check for rows existing in both queries is done considering data in all provided columns.

You can have the same outcome with more control over comparison logic with a mix of [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types) and [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/).

## EXCEPT

The `EXCEPT` operator is very similar in usage to [`UNION`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union), but instead of concatenating outcomes, it outputs only those that exist in the first query.

```sql {4} title="Let's check who did not convert from our Black Friday promotion"
SELECT bf.SubscriberKey
FROM BlackFridayPromoSegment AS bf

EXCEPT

SELECT p.SubscriberKey
FROM PurchasesDataPoint AS p
```

![A Venn diagram of two overlapping ellipses, the BlackFridayPromoSegment Data Extension on the left and PurchasesDataPoint on the right. Only the part of the left ellipse outside the overlap is highlighted, as EXCEPT drops every row that the second query also returns.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-venn-except-light.webp)

Diagram: EXCEPT returns the subscribers of BlackFridayPromoSegment that are not in PurchasesDataPoint. [Open in Diagramforce](https://diagramforce.com/#diagram=v3.TVLRTsJAEPyVZn29a66gUftgArX4RNJEY0wsDxc4pFCvtQcIMffvzl4Bfdrbyd5kZnZ_aE9pIkijUBIPVaxI0AOa_C3Li5c0Gtd6vpl01UIfi675bJ5NOL0IGUUFslhpZxwnWjQVtiyCDw282iLgXWcAnfKd8hLO5p5YRkbpey8m3GFtZDAj3Vct1-CTuBwrzWFu2jP1Yhm_AkTXMsOB0msl6MgFfhxj32gYXFE6COgEHu8EMVmvgZq96WrdOtA4s3VBRs3b-HNb2uC3tCfHGJ1i4ip5vB1m9wiv_3HJoLT_Uwij4_wmG4zIzwR15gMnEeSVO6VUMuLnkqVY8t7PvP8F)

As with [`UNION`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union), `EXCEPT` works only if:

1. Both queries have the same number of columns.
2. Both queries have the same order of columns.
3. Columns in both queries have the same data types.

The check for rows existing in both queries is done considering data in all provided columns.

You can have the same outcome with more control over comparison logic with a mix of [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#join-types) and [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/).

## MCE SQL JOIN Cheat Sheet

All standard SQL JOINs in a single image with name, example Marketing Cloud Engagement-focused use case, key part of the SQL query and diagrams visualising the output. Ready to bookmark or download. Full size version linked below the preview.

![Marketing Cloud Engagement SQL JOIN cheat sheet. Each join has its name, a use case, a Venn diagram and the key SQL, on \_Subscribers as sub, a Data Extension as de and WebinarParticipants as web. Two tables: INNER, LEFT, RIGHT, LEFT EXCLUDING, RIGHT EXCLUDING, FULL and FULL EXCLUDING. Three tables: INNER INNER, INNER LEFT, LEFT INNER, LEFT LEFT, INNER FULL and FULL FULL, which matches the third table on COALESCE of the first two keys.](https://mateuszdabrowski.pl/img/article/article-image-sql-join-cheat-sheet-light.webp)

Diagram: the MCE SQL JOIN cheat sheet, with seven two-table and six three-table joins. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7Vn7b-JGEP5XVq4q3VUm8gPziNRKHHFyaQmocNc76YgqA5vDrWMj2-TRiv-9s2v8ANvNGBviq8oPCbaX3ZnZ75tvPPu38CCcy6JgwD9BPlOlM0kQhZ_ggoPZh6iQvuWsF0S3v8IyDHXnZPLrgPw8uh6S_pIaPpksKfXhZ8wDw50vTR9Cu3Yp3NpG9oaFP3TrihnQF86_BGb4pm9RafvznR0WhRUb-iScNyVReAZDNQ1s9tjNR7jZ7IjCUjjXJLhpsJsW-_MhbTzMdAnjFVH4AR62JbbaHXz7Tr5oq_0uXMEasMRnZoEPlBA2m42YME9GmadISPPiWJa2TMFZhg1cuLO5dl223qma9rJdKsouFRuxXaAdbBowzbUb9w7HJsK8dpZ5Sidl3oDNS9i8BMy8B3Kvvb8Wxsx1Hr0_zbOVFRgtdw7ZZ9OGfNawjfsXjNbUFre6KWUY3UzH9Ho41MeJ3VallHUXvaaeGVJR-B6-r02Ipe14K2NORTK5vIGLxph-hXTpiuSG2pYjEkjJnmMZnkiisSnn1h7St04rwzdVTvl2RQEt65k3d03IuR7xl7Av9Mn0fGLahAkA0Z98anssT3PvlS2gmpH3D4b7ptHwwZrGyoUk6z6_RewTaJ299WVxd_ZbcLXvhtxVs_yQlE2EEzZPkDaFPxyTTcL-wU--BAsJt6IwN1ZcaECkxqMb8nvS491Pb0K89Wxqs-_xvvNARHHYjlvQYBj7jIZweRZP-wt9Jj-ymXbvgXEe9T2e0i0WmfUMbt0k8M1ixJ4saPjgna71lZ6wuY25eecjUL6lpqaqOJQP9MsPrw1y7tqLGA89a3czPGspmRg3LGsH51C5EGq75nwJkKf35NH0l1OblQPkznXuj4R87t-_An_rWyubv0jcs2XwsE9CPgLBHuJfEe6u-XXpF8jqaMCPr6_evzriA-_Qab0Q5l06d9yFlwXoBP6ndkQAEuO_t8uXqggQuItK_eUowBc6PPXH2Khf6qdPc2u9gJodLwKypLQKqID-uT_4eHE9vKqFHsT-YpVBltoKniaObT2DCDgeTVdCC4fYzrYgmtpQEQFXjqkNsa8YlZDlzHSgKniZ0MMF66AXU_vTe32sp8deT8jw42BQoZ4UIVFUjKJZFKSP2tBo32W03BxMpD21CZWIcQqqrIBUS-MB3gLZS-B8yToQ8ZZXqzZITkU-lyMVX_MAVh1fgUJ2pR5USq-7tWUVECZN7eIodQkGvjaPuG9oEdI6Wrn3E3Zvp4YD8Znax1Ef7hpKc1pdpURdxtY5TGoiANTn1YQH7SAlKQb72gjJnsN4HTkJF4KSzXAplxco1mYOvNP4xsyiXqU8KaooOZRp4SlTskyrljtbIQl-l6smwePR-LjVXNBLxHZ-o_OHzA3Jbf3WqAGMbAOHjspqB8-7_D4we-uZUH6USi5g4xkjV-GJqE8X4ZhPdGbahlttoxjRLg7dVZpZaabZLtIuFg9pGxdpHZep4Pbm3sY7cTjt8bkf6Wxncrg-riRuH8A60ZOWpvTawNQgwCObRbgHT3vCHnmR_ewwmxYlbx362glH0ZqZw11-IFKWu_ud7yR5p3bMbIZY1hOsltAvd8GjGFRD6GL98FPzOe6hZNL5G-Iz39iiWtzOPHLPa03WQooTfqKVuCPJJdicIbZQhQVwIbmMTtK-Shon_EfJclfqlGAxZ28lqpzXrfxflVMsLirKxVhcm7PmgpJ8MIkzKcpeT_npW4KowREcG34iSY7DgFPkSrhcXpCPSeX_jiAHObpYS1Ztyp0i9XUdGrMJP7GCrDZbzWO9GrNmVSjOxy6m0Y1bVWvLFdTSxRq4p66l40bXt05dvq9I5obJGU9dHqfaHKngiBt7WYS5-81kxkAxuLtXHZPTUTf2GiW6edTtFjhzqYK5eW3kGjG3P-oN9ElffxOPzOxSiynT3p6I40Dx283mHw)

[View full size](https://mateuszdabrowski.pl/img/article/article-image-sql-join-cheat-sheet-light.webp)
