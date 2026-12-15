# MCE SQL Debugging Email Sends

> Make finding problems with email delivery in Salesforce Marketing Cloud Engagement (MCE) great again. SQL Studio to the rescue.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-15  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

Make finding problems with email delivery in MCE great again. SQL Studio to the rescue.

## Problem with straightforward Email Send analysis

Deliverability issues, unfortunately, are a standard both during the implementation of Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) as well as after the go-live.

The test you sent to yourself during the MCE (Marketing Cloud Engagement) implementation that never arrived in the inbox. The subscriber that asks where is his newsletter with the promo code.

You can try debugging it with Journey Builder data or Reports, but in most cases, those solutions provide either not enough or way too much for the specific check you need to make.

## Solution

```sql
SELECT
      s.SubscriberKey       AS SubscriberKey
    , sub.EmailAddress      AS EmailAddress
    , sub.Status            AS SubscriptionStatus
    , j.JourneyName         AS JourneyName
    , j.VersionNumber       AS JourneyVersion
    , job.EmailName         AS EmailName
    , s.EventDate           AS SentDate
    , job.DeliveredTime     AS DeliveryDate
    , o.EventDate           AS OpenDate
    , c.EventDate           AS ClickDate
    , b.EventDate           AS BounceDate
    , b.BounceCategory      AS BounceCategory
    , b.BounceSubcategory   AS BounceSubcategory
    , b.SMTPBounceReason    AS BounceReason
    , u.EventDate           AS UnsubscribeDate
FROM _Sent                      AS s
    LEFT JOIN _Job              AS job
        ON job.JobID = s.JobID
    LEFT JOIN _Open             AS o
        ON o.JobID = s.JobID
        AND o.ListID = s.ListID
        AND o.BatchID = s.BatchID
        AND o.SubscriberID = s.SubscriberID
        AND o.IsUnique = 1
    LEFT JOIN _Click            AS c
        ON s.JobID = c.JobID
        AND c.ListID = s.ListID
        AND c.BatchID = s.BatchID
        AND c.SubscriberID = s.SubscriberID
        AND c.IsUnique = 1
    LEFT JOIN _Bounce           AS b
        ON s.JobID = b.JobID
        AND b.ListID = s.ListID
        AND b.BatchID = s.BatchID
        AND b.SubscriberID = s.SubscriberID
        AND b.IsUnique = 1
    LEFT JOIN _Unsubscribe      AS u
        ON s.JobID = u.JobID
        AND u.ListID = s.ListID
        AND u.BatchID = s.BatchID
        AND u.SubscriberID = s.SubscriberID
        AND u.IsUnique = 1
    LEFT JOIN _JourneyActivity  AS ja
        ON ja.JourneyActivityObjectID = s.TriggererSendDefinitionObjectID
    LEFT JOIN _Journey          AS j
        ON j.VersionID = ja.VersionID
    LEFT JOIN _Subscribers      AS sub
        ON sub.SubscriberKey = s.SubscriberKey
WHERE s.EventDate >= DATEADD(DAY, -1, GETDATE())
```

Within a few seconds, you will see information about sends from the last day, with all the details that might be useful for debugging, like STMP Bounce Reason, Subscriber Status, Unsubscribe Date, etc.

Wondering what to do with that data? Check out [Email Send Debugging Step-by-Step section](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/#email-send-debugging-step-by-step) below.

> **Note: You Should Know**
>
> If you are running it from the child Business Unit and do not see EmailAddress, BounceCount and Status, add the `Ent.` prefix to `_Subscribers` Data View name in the last `JOIN`. It will pull the data from \_Subscribers of the parent Business Unit.

## Options

You can even adapt the above query to better suit your needs.

### Change timeframe

My default is checking the sends from the last day. You can change it by modifying the [`DATEADD` function](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-date-functions/#dateadd).

### Limit to a single subscriber

If you are looking for a problem related to only one specific subscriber, you can add `s.SubscriberKey = 'SubscriberKeyOfThatContact'` or `sub.EmailAddress = 'specific@email.address'` to the [`WHERE` statement](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators). Or replace the current one not to be limited by the timeframe.

### Limit to a single domain

If you see problems with deliverability for a particular user, I highly recommend checking whether other users from the same domain also have such issues. Maybe it is related to corporate server policy? Add `sub.Domain = 'Recipients.Domain'` to the [`WHERE` statement](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators). Or replace the current one not to be limited by the timeframe.

### Limit to a single email

If the problem is related to just one email asset, you can limit your outcomes by adding `job.EmailName = 'ProblematicEmailName'` to the [`WHERE` statement](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators). Or replace the current one not to be limited by the timeframe.

### Limit to a single Journey

If you want to focus on a single Journey, you can limit your outcomes by adding `j.JourneyName = 'ProblematicJourneyName'` to the [`WHERE` statement](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators). Or replace the current one not to be limited by the timeframe. You can also pinpoint it further by filtering on `j.JourneyVersion`.

### Limit to single engagement type

If you are interested only in bounces and do not need any other sends, add `b.IsUnique = 1` to the [`WHERE` statement](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-where/#logical-operators).

You can use the same approach to output only opens or clicks by changing the prefix from `b` to the [alias](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#table-name-prefix) representing the needed [System Data View](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/).

## Email Send Debugging Step-by-Step

Now you know the Marketing Cloud Engagement Email Send Debugging query in and out. But how to work with the outcomes? And what are the next steps?

As they say, with great power comes great complexity. And that's definitely true for finding the root cause of the undelivered email. The deliverability by itself is already a beautiful mess, and then there are various features and options you can use directly in MCE. Let's dive in.

> **Note: You Should Know**
>
> You don't have to follow the steps below in the same order as presented. You can mix and match them, as long as you leave the Support Ticket creation for when you tried all other options.
>
> I personally debug in that order because, while I wait for SQL Studio to return the output from query, I can check the following steps in parallel.

### 1. Query System Data Views

I like to start with the query described in this guide - filtered down to problematic subscriber - to get a high-level picture of the situation. [SQL Studio](https://mateuszdabrowski.pl/sql-studio/), my free SQL editor that runs inside your own MCE account, is the best place to execute that little exploratory analysis.

Once you see the outcome, there are few possibilities:

- **There is no data for that subscriber/send** » It's time go to to the [next step](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/#2-check-send-log).
- **BounceDate is filled** » Either the email is invalid (hence the bounce), or the recipient's inbox Admin blocked the email (they sometimes use fake bounces to fight spam - especially in enterprise B2B and public markets).
- **OpenDate or ClickDate is filled** » It's time to compare their timestamps with DeliveryDate. If those are within a single second and there are no later subsequent opens/clicks, the email has been checked by an antispam bot and flagged for no delivery to the final recipient (again, B2B and Public). If the timestamps are spread out (especially engagement ones from the DeliveryDate), the email got delivered to the right person, and they just forgot or lost it.
- **DeliveryDate is filled** » If there is no Bounce, Open or Click timestamps, but Delivery is filled in, the email should be in the subscriber's Spam folder or Promotions tab.
- **DeliveryDate is not filled** » It's time go to to the [next step](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/#2-check-send-log).

### 2. Check Send Log

If System Data Views don't have the data or the DeliveryDate is not filled, the email hasn't reached the recipient's inbox. Time to investigate the [Send Log](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/enhanced-send-log/).

Check whether an ErrorCode column value is filled for the send and subscriber you are debugging.

- **There is no data for that subscriber/send** » It's time go to to the [next step](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends/#3-check-all-subscribers-list).
- **ErrorCode is filled** » Check the [Error Code value meaning](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/enhanced-send-log/#send-log-errorcode-values) to find the root cause.
- **ErrorCode is not filled** » The email was sent but not delivered to the recipient - you have deliverability issues. Check your configuration (From Address Management in MCE + SPF/DKIM/DMARC in DNS) and deliverability metrics (Salesforce offers Reputation Audit Test and Sender Rating as [features-on-demand](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/features-on-demand/#deliverability-features)).

### 3. Check All Subscribers List

If there is no trace of the send in System Data Views and Send Log, it means that MCE was not able to attempt sending. There are few possible reasons for that. Let's start with potential subscriber issues by searching for problematic Contact in Email Studio All Subscribers.

- **There is no subscriber** » The most probable reason is subscriber block by MCE [List Detective](https://help.salesforce.com/s/articleView?id=000335444\&type=1) that protects your lists from nasty emails. What frequently trips people is that it scrubs various group addresses like `admin@`, `info@` and [more](https://www.cameronrobert.com.au/sfmc/email-usernames-blocked-by-salesforce-marketing-cloud/). There is a way around it - see the note below.
- **Subscriber Status is Unsubscribed or Held** » Contact is not eligible for receiving the email. Should they want to get it - push them through the official subscription process to stay compliant.

> **Note: You Should Know**
>
> Before you start, make sure that the contact opted in. The check below creates a real subscriber if the address is not blocked.
>
> To confirm that List Detective is the culprit, try to add the address manually in Email Studio » Subscribers » All Subscribers » Create. If it is blocked, you will see the `Your SPAM filter does not allow this email address and cannot be added.` error.
>
> You can get around a confirmed block with an [Allow entry](https://help.salesforce.com/s/articleView?id=005468004\&type=1). Should you? If it's only about a single contact, ask for a different email address first. An Allow entry affects more than that one person:
>
> - It works for all Business Units, not only the one you are sending from.
> - A username entry works for all domains. Allow `info` to reach one contact, and you let in `info@` addresses from other companies as well.
> - Group addresses are often harvested from websites. Without an opt-in, they can hurt your deliverability.
>
> If you do add it, remember to republish your Triggered Sends and Journey Builder emails - the change applies only to new send jobs.

If you are sending through Journey Builder and in the Journey configuration selected to use Email Address from the Entry Source instead of Contacts, be sure to also check whether the Email Address field in the Data Extension selected for Entry stores correct email for that subscriber.

### 4. Check Personalised Email Preview

If everything was fine with the Subscriber, another option is an issue with the Email Asset. To check that, go to Content Builder, find the email, go to Preview and Test and select the subscriber in the same context as the one used for sending (for example, in the sendable Data Extension used as an Entry to the Journey). Check also a few other subscribers from the same place.

- **Email Preview errors out for all Subscribers** » There is an issue with your email (probably with some programmatic content) that errored out during send.
- **Email Preview errors out only for that Subscriber** » There is an issue with the personalisation data of that subscriber that clashes with your programmatic content.

### 5. Check Suppressions and Exclusions

If there are no errors within the Preview, the next potential culprit can be Exclusion or Suppression. There are quite a lot of them, and not all will be relevant for you, depending on the MCE configuration and method of sending, so be sure to check applicable ones from the Exclusion List, Exclusion Script, Suppression List, Auto-Suppression List.

### 6. Create Support Ticket

If, after all those checks, there is still no answer to the root cause - create a Support Ticket. Sometimes, it can be a master unsubscribe, server-related queue build-up or a bug on the MCE backend.

### Email Send Debugging Flowchart

Prefer complex processes visualised? Got you covered:

![Flowchart titled Marketing Cloud Engagement: Debugging Email Sends, starting from a subscriber who did not get an email. Step 1, Query System Data Views: when data is available and BounceDate is filled, check the bounce details, which point to an invalid address or a block by the recipient's admin (B2B). When OpenDate or ClickDate is filled, compare the Delivery, Open and Click dates: within one second means a bot antispam blocked the email (B2B), otherwise it was delivered correctly. When only DeliveryDate is filled, the email is in the Spam or Promotion folder. With no data, or no DeliveryDate, step 2, Check Send Log: with data, an empty ErrorCode column means a deliverability or antispam issue and a filled one means checking the Error Code meaning. With no data, step 3, Check All Subscribers List: a missing subscriber means List Detective validation failed, and a status that is not Active means a non-sendable subscriber status. Otherwise step 4, Check Personalised Email Preview: a preview that errors out for all subscribers means an email asset issue, and for that subscriber only a personalisation data issue. A working preview leads to step 5, Check Suppressions and Exclusions, and then step 6, Create Support Ticket.](https://mateuszdabrowski.pl/img/article/article-image-sfmc-debugging-email-sends-light.webp)

Diagram: the six debugging steps as one flowchart, with the check at each step and the root cause each answer points to. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.5Vptb9pIEP4rK9-d1FYG-Q1j-NATEHKqlLS9S9Xe6dQPBm8SK4uNvEsIPfW_3-z6DcLSrI-Y2Do-gGxsmHn2eWbGs_OPdq8NTV3z4UMzu7bRNTRdewsHgswMUEETEq8CNI1u4G8464boDM9WNzf8u-nCDwm6wlFA4T7uQs4SPUf1kkOfu_Qb__OJNvw7NYEy4F92IyzMOYnXn3CyCCOfk1XXlvzyB21oObq24R9gMuXn1mB139W1W23Yt-DkN_jSMAxwhH875m_X8Js_mWd9ezKAX_pj5-gL3N7twX2EX_mJL_pqRudJCAuEgjBAUczQDWbIj1IX4R7xe-fiBUfn3ABdewMnXYNj9gt3YUMZXnRWoY464DzBnfSMjqgf0Q7FSXjNvQVKfEn8ZeaINvfJ_NUadZDlvRa4PVwAhSfxClQztHUNExIuaQiOs2SFv8NLz-AL7nfB-1iA_wg503arQmeLVw5d3-kP-ucFdLrW1YaeDsdDbxtGs4t-X-Fkg66E44hLDX0O8ZqeCEGjMoLcxF0Uz_A8pFzAEgJ6EhhNw_sBjufu2O71chyLo30KCqxG98A2f0bwrzlg5sScWmYGmPucgBld10Jv0LoaZDO4BCLgk4i5J4BsLGzhwRSdh4TgoOGoTW7x_O4pyfaMDDn3NJoVRqEUSgjtkD9JQ9WagjiNAoWU0Xf-M4pnI2da0q842qffu-jeJ5AtRkGQwBqiOEFjEs_vcIBmGzgLVqFXY2v8upnpI17iaELCx4z8gZjtgVufmD-AOULKAKMwqw26nseLpZ9gVU07pnMaTadmgZxJeA_5WEccXShnghRanphxQ1UO9fwVhto1eJKWOao9x6k1LWOK1iG7BTWDbYgK4xrLyPhOLUDaXgqeO7BqC5Dp40FGQoiKkzhJ4LGLbJoZEGcxU8POterHbiuTjOFpZBSxkC79RZMTSpBFG-V84hl1Cjezpg1phK-sGvXymOdZdcsWwt0VJxykY0hoi5j3NNB5TAKcNPRxGEfBRXyj-Eg8MLyTpGKri9IKm3dJUGpfA7MuiW-qPAmbhmX87x-FcZLEyYT3t1QDXr2wTXN7INGS1YL3rpZs01j4snThz0ISsk218Dfo1Rf-znbs4vGvSL7vKF3hZkY_QcZqIJpm9Y6qMopp0BOURIKTl9iPeJe9kej5hPAWsGo71XRPkzzsPHmMCEFlj5qii5CyZiaSRUhpusxqicTyaoyIW239y9SuBkdDhvnekWJ_q8go1sCrTcOcZbwlmBqGPvNul5_WgZCbcdDQOpD5bEWVCehYNXaor4QtKKRiS0nszza3nkmBq8g_x6mvwfo-jjq8bOZV4Fb4Q1f5CjeQfcsE34d4rZpJev3TdPmdPJOku-ugZIqDbP_2Y2FyA_NJhqcoJJQ17Xo1ajqDK61tAMQPK9ZYSUNdo4icewrohC0UXUNN6O9WNM1FkFLMKtbVrvQp7zmbMyNuVZMfR_gISkXU-jV2U8uol9YvosPQYPjoarnke4qpSJUyiXeiGY9e0dAqbaRia2n6MCcrcdjMVMLC-R1mqngOnNM847mAZ4J5k5oDGicMfcrtbCSGjGCjxLAcyNvPJTuljeNZAkB7P5EUUBweOiuyQz7CBWDYRgpGvyoYYCLc-mcxgPbIO1PNO9P0Krp3aG5uN4fW4xkp1iwbb-zCgvOd_2_87wxTL6cE86k8zkVegMFHZxYzFi925gfT6bPti1i85FcIpyP-JpMBWKT9zL98KyC-9KNbn4FN_M55fj4BIgbi-XLETyV-EEK9D7op_THV_dkzVO5N1v9-MY-sKh5JjE3Cm1u241Qxq7V9GcHXrHandO1CTHkK0QQhdwkMGYpNKz_TQyqKv8QcAo9tdhnbAJWvBS72kbjIVrvYKjr1aqsD8z5-AhdHGRcpDw7RJR9SazVnesdhI6HM9rRUi0njVgRGxoZDzEnr_ZPzpvCtr-zbocXc96wc8Gq1HryjoZFIYmveo8WKGChDI-eCLFZsjbC9XIGkXvEdslcmdDZ9EbeeUwymeTQyeQAol_yu6bg8KQRTvQA9oPx9vpSDTa0On6Z9LDTKRWiBYWtoo16Hyj2WQFNOI71c-FQvIeXW7othe16o3XJwj8RGsuTlBEabQ6h6CXqIDJnHj4usnSmpdpPHOxojCX22xp8ajM7TBFKvRuWCkUBTTuS8XGtLvRaVW7sfTB_Ny7RaEpZ5JDyy6iKfkWhxOLWsKk3rfXcl9ejWiEu7KWMfB42EMeXkSpspo16Nyv09DEw-SPFyUbRX1TeZyfui2BoSabcm3OfARxZLd3bj26yOfpXy4geEL7lTjse0mzvescjIGqTFEEyba1JLvSY9LBQJOsU4xskD6tfv3_8F)
