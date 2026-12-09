# MCE SQL Date Functions

> Take control over dates with built-in SQL functions. Let the query do the job. GETDATE, DATEADD, DATEDIFF and AT TIME ZONE in Marketing Cloud Engagement SQL.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/  
Author: Mateusz Dąbrowski  
Last updated: 2026-11-30  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

Take control over dates with built-in SQL functions. Let the query do the job.

Salesforce Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) SQL implementation does not support user-defined functions. There are, however, multiple built-in functions that are useful on a day-to-day basis when working with queries.

Here, I will cover only selected date functions that I find most useful for Marketing Automation purposes. They will help you find the current date, calculate a new one or format it to match your needs.

## GETDATE & GETUTCDATE

The `GETDATE` function is the most straightforward way to get the current timestamp within your query.

```sql
SELECT GETDATE() AS CurrentDate
```

> **Note: You Should Know**
>
> `GETDATE()` gets server time. For MCE (Marketing Cloud Engagement), it means Central Standard Time (UTC-6) without changes between standard and daylight savings time. It cannot be changed, even with timezone and culture settings in Setup.
>
> You can get the datetime with appropriate offset information using the `SYSDATETIMEOFFSET()` function. It will return the same datetime as `GETDATE()` but in a format showcasing the timezone offset: `2020-12-28 15:08:01.7239173 -06:00`.
>
> You can see the 24-hour clock format and milliseconds and UTC-6 offset at the end. This last information will be helpful for timezone conversions with the [`AT TIME ZONE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#at-time-zone) function.
>
> You can also leverage [`TODATETIMEOFFSET`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#at-time-zone-vs-todatetimeoffset) to work with standard `GETDATE`.

The `GETUTCDATE` function works the same as `GETDATE` but returns datetime in the UTC timezone.

```sql
SELECT GETUTCDATE() AS CurrentUTCDate
```

Both return a datetime object (for example, `Oct 30 2020 1:15AM`), so no conversion is needed to use other Date Functions on the outcome of this function.

However, you can limit its output to either date or time part by using [`CONVERT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#cast--convert) or [`FORMAT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#format-with-dates) Functions.

## DATEPART

The `DATEPART` function returns the chosen part of the provided date.

```sql {5} title="Find all Subscribers that joined in 2020"
SELECT
      SubscriberKey
    , EmailAddress
FROM Ent._Subscribers
WHERE DATEPART(YEAR, DateJoined) = 2020
```

It outputs an integer, so be sure you use a number when making comparisons. If you need a string output, check out the similar [`DATENAME`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#datename) function.

> **Note: You Should Know**
>
> There are also three shortcuts for the most popular use cases: `YEAR()`, `MONTH()` and `DAY()`.
>
> ```sql {5} title="Find all Subscribers that joined in 2020 - shorter approach"
> SELECT
>       SubscriberKey
>     , EmailAddress
> FROM Ent._Subscribers
> WHERE YEAR(DateJoined) = 2020
> ```
>
> In the backend, those functions are just wrappers around `DATEPART`, so you can use whatever you prefer.

### Date parts

You can reference date parts both by their full name and an abbreviation.

| Date part   | Abbreviations |
| ----------- | ------------- |
| YEAR        | yy, yyyy      |
| QUARTER     | qq, q         |
| MONTH       | mm, m         |
| DAYOFYEAR   | dy, y         |
| DAY         | dd, d         |
| WEEK        | wk, ww        |
| WEEKDAY     | dw, w         |
| HOUR        | hh            |
| MINUTE      | mi, n         |
| SECOND      | ss, s         |
| MILLISECOND | ms            |
| MICROSECOND | mcs           |
| NANOSECOND  | ns            |

`DAYOFYEAR`, `DAY`, and `WEEKDAY` sounds similar to each other, but they return a bit different value. `DAYOFYEAR` will tell you which day of the year it is (f.e. `257`). `DAY` returns number of the day within the month (f.e. `14`). `WEEKDAY` returns number of the day within a week (f.e. `2` for Monday).

For 99% of MCE needs, you will be fine with `YEAR`, `MONTH`, `DAY`, `HOUR` and `MINUTE`. Using only those with the full name will make your queries readable and straightforward for everyone.

## DATENAME

The `DATENAME` functions return the string value of the specified [date part](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#date-parts) from a given date.

```sql {3} title="Capture the whole day's name"
SELECT
      SubscriberKey
    , DATENAME(WEEKDAY, DateJoined) AS DayJoined
FROM Ent._Subscribers
```

It might help quickly cut the date to just an important part (like a year for anniversary personalisation or capturing anniversary bins). However, its standout feature is returning the day's name for a given date, thanks to the `WEEKDAY` [date part](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#date-parts).

```sql {3-4} title="Create an automation that will capture weekend meetings for Friday reminder"
SELECT SubscriberKey
FROM SalesMeetings
WHERE
    DATENAME(WEEKDAY, DayOfMeeting) IN ('Friday', 'Saturday', 'Sunday')
    AND DATEDIFF(DAY, GETDATE(), DayOfMeeting) < 3
```

It works for months as well: `DATENAME(MONTH, GETDATE())`.

As `DATENAME` returns a string, you won't be able to do any calculations on the outcome - even if it will contain only digits (like `DATENAME` from the `YEAR` date part). If you want to perform operations, you must use the [`DATEPART`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#datepart) function.

## DATEFROMPARTS & DATETIMEFROMPARTS

While [`DATEPART`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#datepart) and [`DATENAME`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#datename) allow you to pull specific parts from a given date, there are also three functions that will enable you to go the other way round.

`DATEFROMPARTS` lets you create a date value from three integers representing a year, month and day.

```sql {3}
SELECT
      SubscriberKey
    , DATEFROMPARTS(2022, 01, 31) AS DateValue
```

`DATETIMEFROMPARTS` is a sibling function that requires more data but outputs a fully-fledged datetime value. On top of the year, month and day, add an hour, minute, seconds and milliseconds. You won't be able to see the time part in the MCE UI (Contact Builder or Email Studio), but it will be available for calculations.

```sql {3}
SELECT
      SubscriberKey
    , DATETIMEFROMPARTS(2022, 01, 31, 23, 59, 59, 0) AS DatetimeValue
```

There is also a third function: `TIMEFROMPARTS`. It requires an hour, minute, seconds, fraction and precision as arguments. Its usefulness in MCE is close to none.

> **Note: You Should Know**
>
> Of course, you don't have to pass hardcoded integers as arguments for those functions - you can pass existing fields or even calculated values.
>
> However, keep in mind that if at least one provided date part is a `NULL`, the whole output will be a `NULL`.

## DATEADD

The `DATEADD` functions give you the power to add and subtract from your date values.

```sql {2-3} title="Add seven days to the current UTC date"
SELECT
      GETUTCDATE()                  AS TrialStartDate
    , DATEADD(DAY, 7, GETUTCDATE()) AS TrialEndDate
```

It requires three things:

1. Date part - The date element that will be changed
2. Number - The integer (or an expression evaluating to integer) for interval
3. Date - The original date that the `DATEADD` function will change. It can be in any date data type. The output will be of the same type.

> **Note: You Should Know**
>
> `DATEADD` does not take into consideration timezone offset.
>
> However, if you change the date with the 31st day of the month by some months and the outcome month is shorter, SQL will account for that and return the last day of a given month.

`DATEADD` is especially useful when used with the [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) statement, as it allows to filter records dynamically:

```sql {5} title="Find all Subscribers that joined within the last month"
SELECT
      SubscriberKey
    , EmailAddress
FROM Ent._Subscribers
WHERE DateJoined >= DATEADD(MONTH, -1, GETDATE())
```

It's even better with ranges:

```sql {5} title="Find all Subscribers registered to an event within the next month"
SELECT
      SubscriberKey
    , EmailAddress
FROM EventRegistration
WHERE EventDate BETWEEN GETDATE() AND DATEADD(MONTH, 1, GETDATE())
```

> **Note: You Should Know**
>
> A similar date calculation is also available with the `DATEADD()` AMPScript function. Depending on the use case, consider whether you want to manipulate the date in the Data Extension or only in the communication.

If the date field is nullable, be sure to use [`COALESCE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#coalesce) or add a [`NULL` checking condition](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#null).

## DATEDIFF

The `DATEDIFF` function calculates the difference between two dates.

You need to provide the [date part](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#date-parts) used for the calculation and two dates (start and end order).

You may use it in the [`SELECT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-select/) statement:

```sql {3} title="Check how long someone was a subscriber"
SELECT
      SubscriberKey
    , DATEDIFF(DAY, DateJoined, GETDATE()) AS SubscriptionTime
FROM Ent._Subscribers
```

You may use it in the [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/) statement:

```sql {3} title="Get everyone who joined 30 days ago, for a day-30 welcome email"
SELECT SubscriberKey
FROM Ent._Subscribers
WHERE DATEDIFF(DAY, DateJoined, GETDATE()) = 30
```

`DATEDIFF` counts the midnights between the two dates, so the time of day does not matter here. For anniversaries, count years instead of days, as a year that includes 29 February has 366 of them. The [anniversary recipe](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#birthdays-and-anniversaries) below does that.

> **Note: You Should Know**
>
> `DATEDIFF` can output positive and negative numbers depending on provided values and their order.
>
> ```sql
> SELECT
>       DATEDIFF(DAY, DATEADD(DAY, -1, GETDATE()), GETDATE()) AS YesterdayPostive     /* Output: 1 */
>     , DATEDIFF(DAY, GETDATE(), DATEADD(DAY, -1, GETDATE())) AS YesterdayNegative    /* Output: -1 */
> ```
>
> It is crucial for creating correct comparisons within [`WHERE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/).

It takes into consideration the leap years. If you provide dates with [offset](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#at-time-zone), it will include the timezone differences and Daylight Saving Time.

You can also use `DATEDIFF` for capturing ranges.

```sql {5} title="Find all Subscribers registered to an event within next 31 days"
SELECT
      SubscriberKey
    , EmailAddress
FROM EventRegistration
WHERE DATEDIFF(DAY, GETDATE(), EventDate) <= 31
```

It is shorter than [`DATEADD`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#dateadd) but with a different level of control. Because `DATEDIFF` operates on [Date Parts](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#date-parts), it will consider only the chosen part. For example:

```sql {2-3} title="Different ranges, same outcome"
SELECT
      DATEDIFF(MONTH, 'Mar 31 2021', 'Apr 01 2021') AS ShortDiff    /* Output: 1 */
    , DATEDIFF(MONTH, 'Mar 01 2021', 'Apr 30 2021') AS LongDiff     /* Output: 1 */
```

Despite dates in the first `DATEDIFF` being just a day apart and in the second nearly two months apart, both return `1`. The reason is that `DATEDIFF` compares only the month date part - March to April is a single month of difference.

Depending on the use case, it might be good or bad, so be sure to select the correct function for your needs.

> **Note: You Should Know**
>
> There is a limit to how big the difference can be. If you go down to the `SECOND` [date part](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#date-parts), the query's maximum time difference is 68 years, 19 days, 3 hours, 14 minutes and 7 seconds. It shouldn't be an issue in MCE for most use cases. When it is, the run fails [without a reason](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#automation-failed-due-to-system-error), so switch to `DATEDIFF_BIG`, which takes the same arguments and returns a `BIGINT`.

If the date field is nullable, be sure to use [`COALESCE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#coalesce) or add a [`NULL` checking condition](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-null-functions/#null).

## AT TIME ZONE

The `AT TIME ZONE` function provides two incredible features:

1. It can give timezone offset information for any datetime missing this data.
2. It can convert datetime with offset to a different timezone.

It's a must-have for multi-country senders and beneficial for others planning to personalize or calculate using date data.

> **Note: You Should Know**
>
> `AT TIME ZONE` always outputs `DATETIMEOFFSET` data type. If you need it in another type/format, use [`CONVERT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#convert) or [`FORMAT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#format-with-dates).

### Add offset with AT TIME ZONE

When you work with timezones, you want to have offset for the datetime fields you are using. Unfortunately, in most cases, it is missing. Neither MCE system timestamps nor the popular [`GETDATE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#getdate--getutcdate) function provides offset information.

You can quickly fix it with `AT TIME ZONE`. When you apply this function to a timezone-less datetime, it will assume that you are defining it and return value with an appropriate offset.

```sql title="Daylight Saving Time magic"
SELECT
      CONVERT(DATETIME2(0), '2020-01-01T18:00:00') AT TIME ZONE 'Central Standard Time' AS CST  /* Output: 2020-01-01 18:00:00 -06:00 */
    , CONVERT(DATETIME2(0), '2020-07-01T18:00:00') AT TIME ZONE 'Central Standard Time' AS CDT  /* Output: 2020-07-01 18:00:00 -05:00 */
```

In the above snippet, we [`CONVERT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#convert) the dates to datetime without offset. Then the `AT TIME ZONE` function adds the offset and calculates the Daylight Saving Time offset change for you.

> **Note: You Should Know**
>
> Not all available [timezones](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#available-timezones) observe Daylight Saving Time. For example, `Central Standard Time` observes DST, while `Central America Standard Time` does not. Always double-check the behaviour of the timezone you are selecting for your query.

### AT TIME ZONE vs TODATETIMEOFFSET

As astonishing as it might seem, taking Daylight Saving Time into consideration is a problem when working with Marketing Cloud Engagement system dates (including the [`GETDATE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#getdate--getutcdate)).

MCE uses Central Standard Time (UTC-6) **without** changes between standard and daylight savings time. It means that `AT TIME ZONE`'s excellent feature is working against us.

There are, however, two workarounds:

1. `Central America Standard Time`. It is a CST-like timezone that stays at the same offset for the whole year.

```sql title="No Daylight Saving Time magic"
SELECT
      CONVERT(DATETIME2(0), '2020-01-01T18:00:00') AT TIME ZONE 'Central America Standard Time' AS CST      /* Output: 2020-01-01 18:00:00 -06:00 */
    , CONVERT(DATETIME2(0), '2020-07-01T18:00:00') AT TIME ZONE 'Central America Standard Time' AS AlsoCST  /* Output: 2020-07-01 18:00:00 -06:00 */
```

2. `TODATETIMEOFFSET`. It is a simplified version of the `AT TIME ZONE` that adds arbitrary offset without any logic on Daylight Saving Time. Just as we would like for the MCE system dates.

To use it, provide a datetime and an offset (for example, `'-06:00'` or `'+01:00'`):

```sql title="No Daylight Saving Time magic"
SELECT
      TODATETIMEOFFSET(CONVERT(DATETIME2(0), '2020-01-01T18:00:00'), '-06:00')  AS CST      /* Output: 2020-01-01 18:00:00 -06:00 */
    , TODATETIMEOFFSET(CONVERT(DATETIME2(0), '2020-07-01T18:00:00'), '-06:00')  AS AlsoCST  /* Output: 2020-07-01 18:00:00 -06:00 */
```

Of course, for any datetime values that include the Daylight Saving Time - pushed from a website or your data warehouse - [`AT TIME ZONE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#add-offset-with-at-time-zone) will be the better solution.

### Change timezone with AT TIME ZONE

`AT TIME ZONE` is useful also for changing the timezone of a datetime with offset.

You use it as previously - by providing the original datetime and the target timezone. But because the first argument already contains the offset, the function will convert the time to a new timezone in this scenario.

```sql title="Change CST datetime with offset to CET"
SELECT CONVERT(DATETIMEOFFSET(0), '2018-01-01 18:00:00 -06:00') AT TIME ZONE 'Central European Standard Time' AS CSTtoCET /* Output: 2020-01-02 01:00:00 +01:00 */
```

It will also automatically consider any differences between Daylight Saving Time start and end times for each timezone.

> **Note: You Should Know**
>
> You can leverage both features of the `AT THE TIMEZONE` in one line to apply the timezone to offset-less datetime and convert it to another timezone by using the function twice:
>
> ```sql title="First, apply the timezone. Then change the timezone"
> SELECT CONVERT(DATETIME2(0), '2020-01-01T18:00:00') AT TIME ZONE 'Central Standard Time' AT TIME ZONE 'Central European Standard Time' AS DateToCSTtoCET /* Output: 2020-01-02 01:00:00 +01:00 */
> ```
>
> It works because the function's first execution [adds the offset with `AT TIME ZONE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#add-offset-with-at-time-zone). The second uses the output with an offset applied and [change the timezone](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#change-timezone-with-at-time-zone).
>
> Of course, for MCE system dates, we still need either of the [workarounds](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#at-time-zone-vs-todatetimeoffset):
>
> ```sql title="No Daylight Saving Time magic but still changing the timezone"
> SELECT
>       GETDATE() AT TIME ZONE 'Central America Standard Time' AT TIME ZONE 'Central European Standard Time' AS SystemDateToCSTtoCET_v1
>     , TODATETIMEOFFSET(GETDATE(), '-06:00') AT TIME ZONE 'Central European Standard Time' AS SystemDateToCSTtoCET_v2
> ```

### Available timezones

You can choose from 140 available timezones:
`Dateline Standard Time`, `UTC-11`, `Aleutian Standard Time`, `Hawaiian Standard Time`, `Marquesas Standard Time`, `Alaskan Standard Time`, `UTC-09`, `Pacific Standard Time (Mexico)`, `UTC-08`, `Pacific Standard Time`, `US Mountain Standard Time`, `Mountain Standard Time (Mexico)`, `Mountain Standard Time`, `Central America Standard Time`, `Central Standard Time`, `Easter Island Standard Time`, `Central Standard Time (Mexico)`, `Canada Central Standard Time`, `SA Pacific Standard Time`, `Eastern Standard Time (Mexico)`, `Eastern Standard Time`, `Haiti Standard Time`, `Cuba Standard Time`, `US Eastern Standard Time`, `Paraguay Standard Time`, `Atlantic Standard Time`, `Venezuela Standard Time`, `Central Brazilian Standard Time`, `SA Western Standard Time`, `Pacific SA Standard Time`, `Turks And Caicos Standard Time`, `Newfoundland Standard Time`, `Tocantins Standard Time`, `E. South America Standard Time`, `SA Eastern Standard Time`, `Argentina Standard Time`, `Greenland Standard Time`, `Montevideo Standard Time`, `Magallanes Standard Time`, `Saint Pierre Standard Time`, `Bahia Standard Time`, `UTC-02`, `Mid-Atlantic Standard Time`, `Azores Standard Time`, `Cape Verde Standard Time`, `UTC`, `Morocco Standard Time`, `GMT Standard Time`, `Greenwich Standard Time`, `W. Europe Standard Time`, `Central Europe Standard Time`, `Romance Standard Time`, `Central European Standard Time`, `W. Central Africa Standard Time`, `Namibia Standard Time`, `Jordan Standard Time`, `GTB Standard Time`, `Middle East Standard Time`, `Egypt Standard Time`, `E. Europe Standard Time`, `Syria Standard Time`, `West Bank Standard Time`, `South Africa Standard Time`, `FLE Standard Time`, `Israel Standard Time`, `Kaliningrad Standard Time`, `Libya Standard Time`, `Arabic Standard Time`, `Turkey Standard Time`, `Arab Standard Time`, `Belarus Standard Time`, `Russian Standard Time`, `E. Africa Standard Time`, `Iran Standard Time`, `Arabian Standard Time`, `Astrakhan Standard Time`, `Azerbaijan Standard Time`, `Russia Time Zone 3`, `Mauritius Standard Time`, `Saratov Standard Time`, `Georgian Standard Time`, `Caucasus Standard Time`, `Afghanistan Standard Time`, `West Asia Standard Time`, `Ekaterinburg Standard Time`, `Pakistan Standard Time`, `India Standard Time`, `Sri Lanka Standard Time`, `Nepal Standard Time`, `Central Asia Standard Time`, `Bangladesh Standard Time`, `Omsk Standard Time`, `Myanmar Standard Time`, `SE Asia Standard Time`, `Altai Standard Time`, `W. Mongolia Standard Time`, `North Asia Standard Time`, `N. Central Asia Standard Time`, `Tomsk Standard Time`, `China Standard Time`, `North Asia East Standard Time`, `Singapore Standard Time`, `W. Australia Standard Time`, `Taipei Standard Time`, `Ulaanbaatar Standard Time`, `North Korea Standard Time`, `Aus Central W. Standard Time`, `Transbaikal Standard Time`, `Tokyo Standard Time`, `Korea Standard Time`, `Yakutsk Standard Time`, `Cen. Australia Standard Time`, `AUS Central Standard Time`, `E. Australia Standard Time`, `AUS Eastern Standard Time`, `West Pacific Standard Time`, `Tasmania Standard Time`, `Vladivostok Standard Time`, `Lord Howe Standard Time`, `Bougainville Standard Time`, `Russia Time Zone 10`, `Magadan Standard Time`, `Norfolk Standard Time`, `Sakhalin Standard Time`, `Central Pacific Standard Time`, `Russia Time Zone 11`, `New Zealand Standard Time`, `UTC+12`, `Fiji Standard Time`, `Kamchatka Standard Time`, `Chatham Islands Standard Time`, `UTC+13`, `Tonga Standard Time`, `Samoa Standard Time`, `Line Islands Standard Time`.

Don't worry about Daylight Saving Time names - `AT TIME ZONE` use the Standard ones and will take care of DST.

## FORMAT with Dates

The `FORMAT` works only with datetime and numeric values, outputs a string and requires:

1. Value to be formatted (can be a column, string or a function)
2. Format specifier to be applied
3. Optionally - ISO culture code

It is a perfect tool to manipulate any dates (or date-like strings with the help of [conversion](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/)) available in your Data Extensions. For personalization. For comparison between system and imported dates outside of the query. For preparing data to export it to an external system with specific format requirements.

```sql title="Instead of creating complex AMPScript logic to adapt dates, format them"
SELECT
      FORMAT(CONVERT(DATE, '10/30/2020'), 'd', 'en-GB') AS DateOrderedProperly
    , FORMAT(GETUTCDATE(), 'dd/MM/yyyy')                AS TodayCustomFormat
    , FORMAT(DateJoined, 'D', 'de-DE')                  AS DateExpandedIndian
```

In the example above, the first two `FORMAT` functions return the date in the same format - `30/10/2020` - one by using manually provided value, another by taking the current UTC date from the function.

The last line outputs `Freitag, 7. Februar 2020`. Neat for running it with [`CASE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/#conditional-values-with-case) to change your short date into an extended date personalized on user language.

### Standard date formats

Above, you have seen three different format specifiers used to manipulate the date, but many more are available. You can find the most useful below:

| Format specifier | Description        | Example (for US culture)              |
| ---------------- | ------------------ | ------------------------------------- |
| 'd'              | Short date         | 10/30/2020                            |
| 'D'              | Long date          | Friday, October 30, 2020              |
| 'm'/'M'          | Month Day          | October 30                            |
| 'y'/'Y'          | Year Month         | October 2020                          |
| 't'              | Short time         | 2\:15 PM                              |
| 'T'              | Long time          | 2\:15\:30 PM                          |
| 'g'              | General short time | 10/30/2020 2\:15 PM                   |
| 'G'              | General long time  | 10/30/2020 2\:15\:30 PM               |
| 'f'              | Full short time    | Friday, October 30, 2020 2\:15 PM     |
| 'F'              | Full long time     | Friday, October 30, 2020 2\:15\:30 PM |
| 'r'/'R'          | RFC1123            | Fri, 30 Oct 2020 14\:15\:30 GMT       |

As highlighted in the table header - the examples are for the MCE default US culture formating. If you add a specific culture code as a third parameter, the outcome will be different, as various countries have different defaults of elements order and separator style.

You can find the complete list of standard date format specifiers on [Microsoft .Net Doc Pages](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-date-and-time-format-strings).

### Custom date formats

Of course, you are not limited to the formats shown above. Whenever you want something different, you can create a custom format by just providing a full pattern instead of a short specifier by using those elements:

| Format specifier | Description                     | Example (for US culture) |
| ---------------- | ------------------------------- | ------------------------ |
| 'd'              | Day of the month                | 1                        |
| 'dd'             | Zero-based day of the month     | 01                       |
| 'ddd'            | Abbreviated day of the month    | Mon                      |
| 'dddd'           | Full day of the month           | Monday                   |
| 'M'              | Month                           | 1                        |
| 'MM'             | Zero-based month                | 01                       |
| 'MMM'            | Abbreviated month               | Jan                      |
| 'MMMM'           | Full month                      | January                  |
| 'yy'             | Last two digits of the year     | 20                       |
| 'yyyy'           | Four digits year                | 2020                     |
| 'h'              | Hour (12-hour clock)            | 1                        |
| 'hh'             | Zero-based hour (12-hour clock) | 01                       |
| 'tt'             | AM/PM designator                | AM                       |
| 'H'              | Hour (24-hour clock)            | 13                       |
| 'HH'             | Zero-based hour (24-hour clock) | 01                       |
| 'm'              | Minute                          | 1                        |
| 'mm'             | Zero-based minute               | 01                       |
| 's'              | Seconds                         | 1                        |
| 'ss'             | Zero-based seconds              | 01                       |
| ':'              | Time separator                  | ':'                      |
| '/'              | Date separator                  | '/'                      |

Again, the examples are for the default US culture formatting and might look different for different cultures (for example, the hour separator might be changed automatically to `.` for Italy).

You can use the above format specifiers to obtain the exact format needed:

```sql
SELECT FORMAT(GETUTCDATE(), 'dddd (dd MMMM yyyy) - HH:mm', 'en-GB') AS FormattedDate
```

The above query will return `Saturday (30 October 2020) - 02:15`.

You can find the complete list of custom date format specifiers on [Microsoft .Net Doc Pages](https://docs.microsoft.com/en-us/dotnet/standard/base-types/custom-date-and-time-format-strings).

> **Note: You Should Know**
>
> AMPScript uses very similar custom formatting with `FORMAT()` and `FORMATDATE()` functions. Depending on the use case, consider whether you want to manipulate the date visual representation in the Data Extension or only in the communication.

## Date Recipes

The functions above are the building blocks. Below, you will find how to combine them for the date questions that come up most often in MCE.

### Today and Yesterday

`GETDATE` returns the current date and time, so `DATEADD(DAY, -1, GETDATE())` gives you the last 24 hours, not yesterday. Run it at 9\:00, and it skips the opens from yesterday morning while it includes the ones from this morning. Cut the time off with [`CONVERT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#convert) to `DATE`, and the boundaries fall on midnight:

```sql {5-7} title="Opens from yesterday"
SELECT
      SubscriberKey
    , EventDate
FROM _Open
WHERE
    EventDate >= DATEADD(DAY, -1, CONVERT(DATE, GETDATE()))
    AND EventDate < CONVERT(DATE, GETDATE())
```

For today, keep only `EventDate >= CONVERT(DATE, GETDATE())`.

The range starts with `>=` and ends with `<` on the next midnight. It catches every moment of the last day, while `BETWEEN` with `23:59:59` at the end would miss an open at 23\:59\:59.500. The same pattern works for any period, as you will see in a moment.

The midnight here is the server's, in Central Standard Time without Daylight Saving Time. For subscribers in Poland, the server's yesterday runs from 7\:00 to 7\:00 their time in winter, and from 8\:00 in summer. If your report must follow their calendar, convert the dates first with [`AT TIME ZONE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#at-time-zone-vs-todatetimeoffset).

### Last Full Month

Monthly reports need the previous calendar month, whichever day the automation runs. SQL Server 2022 added `DATETRUNC`, which cuts a date down to the start of its month (or any other [date part](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#date-parts)), and it works in MCE:

```sql {5-7} title="Opens from the last full month"
SELECT
      SubscriberKey
    , EventDate
FROM _Open
WHERE
    EventDate >= DATEADD(MONTH, -1, DATETRUNC(MONTH, GETDATE()))
    AND EventDate < DATETRUNC(MONTH, GETDATE())
```

Run it on 14 October, and it returns the opens from 1 to 30 September. For the last 12 full months, change `-1` to `-12`. Data Views keep only [six months of data](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#data-views-basics), so a report that long needs your own copy of the events.

### Birthdays and Anniversaries

Birthday emails need everyone whose birth date falls on today's day and month, in any year. Move the birth date into the current year with [`DATEADD`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#dateadd) and [`DATEDIFF`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#datediff), and compare it with today:

```sql {5} title="Customers with a birthday today"
SELECT
      SubscriberKey
    , FirstName
FROM Customers
WHERE DATEADD(YEAR, DATEDIFF(YEAR, BirthDate, GETDATE()), BirthDate) = CONVERT(DATE, GETDATE())
```

`DATEDIFF` counts the calendar years between the birth date and today, and `DATEADD` adds them back, which lands on this year's birthday. It also takes care of 29 February. In other years, `DATEADD` moves it to 28 February, as it [falls back to the last day of a shorter month](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#dateadd), so those customers get their email on 28 February.

The same pattern sends subscription anniversaries from [`_Subscribers`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_subscribers):

```sql {5-7} title="Subscription anniversaries today"
SELECT
      SubscriberKey
    , DateJoined
FROM _Subscribers
WHERE
    DATEADD(YEAR, DATEDIFF(YEAR, DateJoined, GETDATE()), CONVERT(DATE, DateJoined)) = CONVERT(DATE, GETDATE())
    AND DATEDIFF(YEAR, DateJoined, GETDATE()) > 0
```

`DateJoined` has a time, so `CONVERT` cuts it off before the comparison. The second condition skips everyone who joined today, as zero years after today is still today.

### Unix Timestamps

Apps and web forms often send dates as Unix timestamps: the number of seconds since midnight on 1 January 1970 in UTC, such as `1791936000`. [`DATEADD`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#dateadd) turns them into a date:

```sql {3} title="Unix timestamps as dates"
SELECT
      EventId
    , DATEADD(SECOND, CreatedAt, '1970-01-01') AS CreatedAtUTC
FROM AppEvents
/* CreatedAt: 1791936000, Output: 2026-10-14 00:00:00.000 */
```

JavaScript and many APIs count milliseconds instead, which gives a 13-digit number. It is too big for `DATEADD`, which takes only an `INT`, and MCE does not tell you so. The query passes the syntax check, then fails during the run, and Automation Studio says only ["Automation failed due to system error."](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/#automation-failed-due-to-system-error) The value is also too big for a Number field, so store such timestamps in a Text or Decimal field. Convert the value to `BIGINT`, and split it into the seconds and the remaining milliseconds:

```sql {3-7} title="Unix timestamps in milliseconds as dates"
SELECT
      EventId
    , DATEADD(
        MILLISECOND,
        CONVERT(BIGINT, CreatedAtMs) % 1000,
        DATEADD(SECOND, CONVERT(BIGINT, CreatedAtMs) / 1000, '1970-01-01')
      ) AS CreatedAtUTC
FROM AppEvents
/* CreatedAtMs: 1791936000123, Output: 2026-10-14 00:00:00.123 */
```

Both outputs are in UTC. To compare them with MCE dates, subtract six hours with `DATEADD(HOUR, -6, ...)`, as the server stays at UTC-6 all year. Going the other way, `DATEDIFF(SECOND, '1970-01-01', GETUTCDATE())` returns the current Unix timestamp. For milliseconds, use `DATEDIFF_BIG`, as their number does not fit the `INT` of `DATEDIFF` either.

### ISO 8601 for APIs

APIs and data warehouses often expect dates as ISO 8601 text in UTC, such as `2026-10-14T09:05:07.123Z`. Build it with [`FORMAT`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#custom-date-formats). `T` and `Z` are not format specifiers, so `FORMAT` copies them as they are. MCE dates are in UTC-6, so add six hours before the `Z` claims UTC:

```sql {3} title="Open dates for an API"
SELECT
      SubscriberKey
    , FORMAT(DATEADD(HOUR, 6, EventDate), 'yyyy-MM-ddTHH:mm:ss.fffZ') AS EventDateISO
FROM _Open
```

`FORMAT` calls .NET for every row, which makes it slow on a large Data View. `CONCAT(CONVERT(VARCHAR(23), DATEADD(HOUR, 6, EventDate), 126), 'Z')` gives the same text faster, with one catch: [style 126](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-conversion-functions/#convert-date-style-codes) drops `.000` when the milliseconds are zero, so the length of the output varies. Use it when the receiving system accepts both forms.
