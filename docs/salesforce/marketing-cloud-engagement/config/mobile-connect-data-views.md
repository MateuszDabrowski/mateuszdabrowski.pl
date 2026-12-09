# MCE Mobile Connect Data Views

> Dive deep into SMS System Data Views - the backend Marketing Cloud Engagement (MCE) data. Actionable pearls await.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-09  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Data Views Basics

MobileConnect Data Views work mostly the same way as the [System Data Views](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/system-data-views/#data-views-basics) you know from emails, journeys and automations. They are built-in backend tables that you can freely use in SQL queries for quick reports or to feed your own Data Extensions, and with [one exception](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ssjs/snippets/ssjs-mobileconnect-phone-change/), you **cannot change** them.

Below you can find the MobileConnect SMS Data Views. The push channel ones are in the [MobilePush Data Views article](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/mobile-push-data-views/), and the [Email Studio](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/system-data-views/#subscriber-data-views), [Journey Builder](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/system-data-views/#journey-data-views) and [Automation Studio](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/system-data-views/#automation-data-views) ones in the [System Data Views article](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/system-data-views/).

They hold two kinds of data, though. [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking) and [`_SMSSubscriptionLog`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smssubscriptionlog) log events (messages sent and received, and subscription changes), while [`_MobileAddress`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_mobileaddress) and [`_UndeliverableSMS`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_undeliverablesms) show only the current state of each Mobile Number.

`_SMSSubscriptionLog` keeps more than 6 months of data, but Salesforce gives no retention for `_SMSMessageTracking`, so copy the messages you want to keep with a scheduled Automation. In high-volume accounts, a better idea is exporting them to an external Data Warehouse, as big copies can slow down Marketing Cloud Engagement (formerly Salesforce Marketing Cloud).

The data covers all numbers on your private short and long codes, but only opted-in numbers on shared short codes.

Some of the MobileConnect Data Views are legacy. Salesforce no longer supports [`_MobileAddress`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_mobileaddress) and [`_MobileSubscription`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_mobilesubscription), and [`_SubscriberSMS`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_subscribersms) stays empty, so none of them belongs in your regular processes. Still, keep them in mind for edge cases and dirty workarounds. `_MobileAddress` is even unique among all Data Views, as you can update it with SSJS - for example to [change a Mobile Number](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ssjs/snippets/ssjs-mobileconnect-phone-change/).

Most reports you build will join a few of these Data Views, and the diagram shows where each join lands. **The Mobile Number is the one key all of them share**, because MobileConnect assigns most of its data to the number, not the Contact (more on that in [Mobile Numbers and Contacts](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#mobile-numbers-and-contacts)). [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking) sits in the middle, as it is the only one that also carries the Journey and send IDs.

![Data model of the Marketing Cloud Engagement MobileConnect Data Views, with \_SMSMessageTracking in the middle. Its ResponseToMobileMessageTrackingID joins its own MobileMessageTrackingID. On the left, its JBDefinitionID joins \_Journey on VersionID, its JBActivityID joins \_JourneyActivity on ActivityID, and \_JourneyActivity joins \_Journey on VersionID. Its SubscriberID, SMSJobID and SMSBatchID join the SMS Send Log Data Extension on SubID, SmsJobID and SmsBatchID. On the right, its Mobile joins the MobileNumber of \_SMSSubscriptionLog and \_UndeliverableSMS and the \_MobileNumber of \_MobileAddress, which also holds \_ContactID, and its KeywordID joins \_SMSSubscriptionLog on SubscriptionDefinitionID.](https://mateuszdabrowski.pl/img/article/article-image-sfmc-mobileconnect-data-views-light.webp)

Diagram: how the MobileConnect Data Views join on the Mobile Number, and how \_SMSMessageTracking connects them to the Journey Data Views and the SMS Send Log. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7VlRc6M2EP4rDNe-tJCCwcb2w00vyaVtGs90zmnaaefGJQbHJBg8gC_13eS_dxcJkACDOHP3UicztrVI2tV-n1ar5ZP8QZ7qimzDl6yfGdqZJivya2ikZE7AK9KFH-4c6W3wAGqQdVNpFt4DW8HXAfhQQndKd577HMNQXAVq34DDfWhT187Q_9m6fkILLuTp38SOJLKXT-h-pQYgRd5i73_lqTEcKPIerB1pYHiM0md5OphoiryGb3MM0o_wQ9NAAt6fyov5bD4DxoLdt4WO9RIevTLSP2jaONHP-LFC-VX6J7_AZN_nBv-Y_3qV__ohtd9HT6XeKCn65RLmdhufMpxQMoQV-S-EdrFJR23IqMxBngPP_5Gnwc73FeRJEu1YmijEnnduvA2D2L0Nmy0T6VexcVXYGNHxSShmbZnV1Nxf3f1zGDm5WWw730CpcjITUf5EeokqISvkIKHT_7bG-FGZf5P1EZj8-vzSXXmBh5s-X0ZFyK-FdeTjvZN3FV3Q9Xka671kz2jkRE36bNpRVBtE_3gZeUCDXFtJVCYK68s47yqsbza_Du8LXUXzMCPiTfwIoIlrOLeT5ZrVUQgaV7OJ77Fjq6b3qAsD3COcGYG7b4lvw1Ea3kwuumkkuk3ManC7zmclEe1qdG4Mh9WIpl_obwd6p4h2Bwcwy2W2XaIVE7M-kF6CUYqaX7CXaR8Gmbqys--znSGGQemIaQeBmb53MCr7vGGXs67qusc7gL5qB_0gILEbODfhgxgQg8mgBghdH1WQgO0rzWFqiczdOwoQ7tjQl3ulNtoJB6FNzIW5onlg6m4hbhOXQhwrOKihY3CjwX2Lh1c7rpYxJsBqJguscXiHAbDzioreczhWRc1h3vC44UBiBnU_4EmSkh9CblXUmr0EWU8hIHdgpO_Bfrbv8-SoDUbD0GpgtAZVGH9nZwdMcxD1S8u4mPSYiH9Fl5ExbxwnwnuxmMtMQ5T5s9LsvftrUeOwRY3H6unNOmyxEyP1Ir2fL5N8Y3GCpqxrSfp5TquqHJ3ES3xXK2ApSgfVSyWXdZkmvVNyV8rU3z5-3DZej2H2FQfUFc6gyN-B0NLQnm_Rnn2cuBt15ymSCldk31WJRJFiO4jVGHLlFXQFE2HonzggsaME4OVWp4utbjSuWZ0xaljd4Qv-ijtYcW3j3teW3Syz1dGCzNmNF2DmAUYbmqYrRV2DKSFswwjHrDzXd9TIe1gnqshVlS2MtM3WMMc3OMfrFJGZHaztBExH-TKTRyHGWTwD3qAosh1vB8iMcd-mGAT48Q6dbJnWxLqCnn-AkxVaeaI1RuiDdm3tZA0dHIRMUvWBpI6lG0mD_5u0OZZmTEuj8AUkAPJK4iQKn1z12XMSpD6YA6DA8kQUZqpSJcSALqpw7XdpVAJKjCyTZAiDIdKBlWhGsbnp_b83hhT1BJYJ1eSGG-y7Kxx78KD_3xKiF4VFPCAbTvWL9PJovGl9pzvYXJ5wArhXgGtT0C8BdVnRCeivEdotjd7qRxMa2jOJYRnlrFq1-bT6S9CgnL-30QByz9OOP27HC9HBtKxKBU-llaaj-UBxLRXdWVoU9dpaIhUlr1NU6CEqGHg5Smt9OqVBJhkbVRbYpULu8TRg6qQ1JGAqu7Vk4Eef2HAsGwZjWlnSDcqGTMKl_5nb1dK7lVY6tMBKWcFt8ba4UDfmRITPIkIGL2T6KqTjfW1y7gUkl_LnLyNqNzcp5Z_g7APOx7A_OLPXIF2gZMac0DwazfQlUY94Zi-duiHKjDph-nmYvn95-Q8)

> **Note: You Should Know**
>
> Be sure to check the excellent [Dataviews.io](https://dataviews.io) - an interactive system tables relationship diagram created by [Zuzanna Jarczyńska](https://sfmarketing.cloud/author/zjarczynska/). It will for sure help you with multi-view [`JOIN`s](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/).
>
> There is also a more detailed [System Tables relationship diagram](https://dbdiagram.io/d/5ff259ed80d742080a34e3c3) created by [Cameron Roberts](https://cameronrobert.com.au) that contains SQL Database structure along with field lengths.
>
> [Zuza's DataViews.io](https://dataviews.io) | [Cam's Detailed Diagram](https://dbdiagram.io/d/5ff259ed80d742080a34e3c3)

## Mobile Numbers and Contacts

Most of the MobileConnect data is assigned to Mobile Number, not Contact. It means that it might be shared by a few contacts (if multiple have the same mobile number set) or migrate between them (if the mobile number gets reassigned).

It shouldn't be a big problem in B2C environments, as most people will have their mobile number and keep it long. However, unused numbers might be recycled after a few years by telecom and go back to the market and given to a new user.

Mobile number recycling is much more present in the B2B scenario, where there is a bigger chance for shared mobile numbers and much faster recycling of the numbers within the organisation. Many companies reuse the phone number of the employees that left.

## MobileConnect Data Views

MobileConnect Data Views are unique, as most of them are no longer supported by Salesforce. But some still works. All those data views show data limited to a specific Business Unit.

### \_MobileAddress

`_MobileAddress` Data View is officially not supported by Salesforce. But it's too good not to use it. And there is no replacement for it. Why? Because Marketing Cloud Engagement still uses this Data View as a backend data source for the MobileConnect Demographics Data.

**Fields**

| Name             | Description                                                                                                                                                                | Data Type | Nullable |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | -------- |
| \_MobileID       | MobileConnect Contact ID                                                                                                                                                   | Number    | X        |
| \_ContactID      | Global Contact ID (not Contact Key)                                                                                                                                        | Number    |          |
| \_MobileNumber   | Mobile number for the subscriber                                                                                                                                           | Text      |          |
| \_Status         | Status of the Contact                                                                                                                                                      | Number    | X        |
| \_Source         | Source of the Contact                                                                                                                                                      | Number    | X        |
| \_SourceObjectId | ID of the object if `_Source` = 10                                                                                                                                         | Text      | X        |
| \_Priority       | In case the contact uses multiple mobile numbers, the Priority field's value establishes the order in which to use those mobile numbers. `_Priority` = 1 is first in order | Number    | X        |
| \_Channel        | Communication channel. Used to be Mobile, now not in use                                                                                                                   | Text      | X        |
| \_CarrierID      | Numeric code for the mobile carrier used by the contact                                                                                                                    | Number    |          |
| \_CountryCode    | Two letter country code                                                                                                                                                    | Text      |          |
| \_CreatedDate    | Date the mobile address was created                                                                                                                                        | Date      |          |
| \_CreatedBy      | Person responsible for mobile address creation                                                                                                                             | Text      |          |
| \_ModifiedDate   | Date the mobile address was modified                                                                                                                                       | Date      |          |
| \_ModifiedBy     | Person responsible for the modification                                                                                                                                    | Text      | X        |
| \_City           | Contact's City                                                                                                                                                             | Text      | X        |
| \_State          | Contact's State                                                                                                                                                            | Text      | X        |
| \_ZipCode        | Contact's Zip Code                                                                                                                                                         | Text      | X        |
| \_FirstName      | Contact's First Name                                                                                                                                                       | Text      | X        |
| \_LastName       | Contact's Last Name                                                                                                                                                        | Text      | X        |
| \_UTCOffset      | The number of hours from which the user's time zone deviates from UTC. Defaults to 0                                                                                       | Number    | X        |
| \_IsHonorDST     | Whether the user's time zone observers Daylight Savings Time or not. Defaults to false                                                                                     | Boolean   | X        |

**Field Picklist Values**

**`_Status` - 3 values**

| Value | Meaning  |
| ----- | -------- |
| 1     | Active   |
| 2     | Inactive |
| 3     | Deleted  |

**`_Source` - 14 values**

| Value | Meaning          |
| ----- | ---------------- |
| 0     | Unspecified      |
| 1     | Webcollect       |
| 2     | API              |
| 3     | FTAF             |
| 4     | Import           |
| 5     | MoveCopy         |
| 6     | Manual           |
| 7     | SalesForce       |
| 8     | Segmentation     |
| 9     | GenericExtension |
| 10    | CustomObject     |
| 11    | FacebookAPI      |
| 12    | SmartCapture     |
| 13    | MobileOptIn      |

---

**SQL Query**

```sql
SELECT
      mobileAddress._MobileID       AS MobileID
    , mobileAddress._ContactID      AS ContactID
    , mobileAddress._MobileNumber   AS MobileNumber
    , mobileAddress._Status         AS Status
    , mobileAddress._Source         AS Source
    , mobileAddress._SourceObjectId AS SourceObjectId
    , mobileAddress._Priority       AS Priority
    , mobileAddress._Channel        AS Channel
    , mobileAddress._CarrierID      AS CarrierID
    , mobileAddress._CountryCode    AS CountryCode
    , mobileAddress._CreatedDate    AS CreatedDate
    , mobileAddress._CreatedBy      AS CreatedBy
    , mobileAddress._ModifiedDate   AS ModifiedDate
    , mobileAddress._ModifiedBy     AS ModifiedBy
    , mobileAddress._City           AS City
    , mobileAddress._State          AS State
    , mobileAddress._ZipCode        AS ZipCode
    , mobileAddress._FirstName      AS FirstName
    , mobileAddress._LastName       AS LastName
    , mobileAddress._UTCOffset      AS UTCOffset
    , mobileAddress._IsHonorDST     AS IsHonorDST
FROM _MobileAddress AS mobileAddress
```

When working with `_MobileAddress` Data View:

1. There is no guarantee of how long it will work and how long the data will be correct. Be sure you are checking it periodically or - even better - have validation in your code.
2. The rule of thumb when working with MobileConnect is to use the official, supported solutions. Only when they cannot deliver - check whether `_MobileAddress` can help.
3. Do not use the User Interface editor in MobileConnect Demographics part of the Contact to edit information in this Data View. It is broken and overwrites all connected Mobile Numbers with a change made to just one. However, the changes are possible with [SSJS](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/ssjs/snippets/ssjs-mobileconnect-phone-change/) - including ContactID and MobileNumber changes and limited merging. It is the most significant selling point of this Data View.
4. `_MobileAddress` Data View is available in Data Designer within MobileConnect Attribute Group. It allows you to add custom fields to it that you can later leverage in sends.
5. Whenever creating a MobileConnect Contact, be sure to provide the `_MobileNumber` with the dialling code prefix (without the `+` or `00`). For example, Poland has a `+48` dialling code and nine-digit numbers, so the correct format is 48123456789. Double-check whether `_CountryCode` is an appropriate two-letter code (for example, `PL`).
6. The Contact may have multiple Mobile Numbers assigned, but it will receive communication only to the one with the highest `_Priority`.
7. Whenever you add a Mobile Number to a new Contact, for all other Contacts with this number, it gets lower `_Priority` (MCE (Marketing Cloud Engagement) assumes that it was transferred).
8. `_ContactID` makes this Data View useful for cross-channel applications. New Data Views ([`_SMSSubscriptionLog`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smssubscriptionlog) and [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking)) have Subscriber Key information, but if the Mobile Number is shared, it won't provide the data.

---

### \_MobileSubscription

`_MobileSubscription` Data View is officially unsupported by Salesforce. MCE still fills it with data, but there is no guarantee of how long it will persist or whether it will be correct.

Worry not, there is a nearly identical Data View available and supported - [`_SMSSubscriptionLog`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smssubscriptionlog).

The new Data View contains nearly all the same fields (sans `_CreatedBy` and `_ModifiedBy`) and even adds three more (`LogDate`, `SubscriberKey` and `MovileSubscriptionID`).

**Fields**

| Name                       | Description                                              | Data Type | Nullable |
| -------------------------- | -------------------------------------------------------- | --------- | -------- |
| \_SubscriptionDefinitionID | The unique ID of the subscription record                 | Text      |          |
| \_MobileNumber             | Mobile number for the subscriber                         | Text      |          |
| \_OptOutStatusID           | Whether the subscriber has opted out of SMS messages     | Text      | X        |
| \_OptOutMethodID           | Method the subscriber used to opt-out of SMS messages    | Text      | X        |
| \_OptOutDate               | Date, the subscriber, opted out of SMS messages          | Date      | X        |
| \_OptInStatusID            | Whether the subscriber has opted-in to the SMS messages  | Text      |          |
| \_OptInMethodID            | Method the subscriber used to opt-in to the SMS messages | Text      | X        |
| \_OptInDate                | Date, the subscriber, opted-in to the SMS messages       | Date      | X        |
| \_Source                   | The subscription source                                  | Text      | X        |
| \_CreatedDate              | Date the subscription was created                        | Date      |          |
| \_CreatedBy                | Person responsible for subscription creation             | Text      | X        |
| \_ModifiedDate             | Date the subscription was modified                       | Date      |          |
| \_ModifiedBy               | Person responsible for the modification                  | Text      | X        |

**Field Picklist Values**

**`_OptOutStatusID` - 4 values**

| Value | Meaning             |
| ----- | ------------------- |
| 0     | NotOptedOut         |
| 1     | OptedOut            |
| 10    | DeletingNotOptedOut |
| 11    | DeletingOptedOut    |

**`_OptOutMethodID` - 5 values (more can come in the future)**

| Value | Meaning                              |
| ----- | ------------------------------------ |
| 4     | Import                               |
| 6     | Application                          |
| 14    | MobileOriginated                     |
| 15    | Suppression                          |
| NULL  | Subscriber texted an Opt-Out Keyword |

**`_OptInStatusID` - 6 values**

| Value | Meaning              |
| ----- | -------------------- |
| 0     | NotOptedIn           |
| 1     | OptInPending         |
| 2     | OptedIn              |
| 10    | DeletingNotOptedIn   |
| 11    | DeletingOptInPending |
| 12    | DeletingOptedIn      |

**`_OptInMethodID` - 14 values**

| Value | Meaning            |
| ----- | ------------------ |
| 0     | Unspecified        |
| 1     | WebCollect         |
| 2     | API                |
| 3     | FTAF               |
| 4     | Import             |
| 5     | MoveCopy           |
| 6     | Application        |
| 7     | SalesForce         |
| 8     | Segmentation       |
| 9     | GenericExtension   |
| 10    | CustomObject       |
| 11    | RMM                |
| 12    | Mobile Opt-In      |
| 13    | DeviceRegistration |

**`_Source` - 5 values**

| Value | Meaning      |
| ----- | ------------ |
| 2     | API          |
| 4     | Import       |
| 6     | Application  |
| 10    | CustomObject |
| 12    | MobileOptIn  |

---

**SQL Query**

```sql
SELECT
      mobileSub._SubscriptionDefinitionID   AS SubscriptionDefinitionID
    , mobileSub._MobileNumber               AS MobileNumber
    , mobileSub._OptOutStatusID             AS OptOutStatusID
    , mobileSub._OptOutMethodID             AS OptOutMethodID
    , mobileSub._OptOutDate                 AS OptOutDate
    , mobileSub._OptInStatusID              AS OptInStatusID
    , mobileSub._OptInMethodID              AS OptInMethodID
    , mobileSub._OptInDate                  AS OptInDate
    , mobileSub._Source                     AS Source
    , mobileSub._CreatedDate                AS CreatedDate
    , mobileSub._CreatedBy                  AS CreatedBy
    , mobileSub._ModifiedDate               AS ModifiedDate
    , mobileSub._ModifiedBy                 AS ModifiedBy
FROM _MobileSubscription AS mobileSub
```

You shouldn't be working with `_MobileSubscription` Data View. Use [`_SMSSubscriptionLog`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smssubscriptionlog) instead.

---

### \_SubscriberSMS

`_SubscriberSMS` Data View is a **legacy table**. It is neither supported nor updated, and you won't have records there. MCE used it in pre-MobileConnect times, so I do not recommend using it for any projects.

**Fields**

| Name                    | Description                                                       | Data Type | Nullable |
| ----------------------- | ----------------------------------------------------------------- | --------- | -------- |
| SubscriberID            | The subscriber ID for the affected subscriber                     | Number    |          |
| SubscriberKey           | The subscriber key for the affected subscriber                    | Text      |          |
| MobileNumber            | Mobile number for the subscriber                                  | Phone     |          |
| TransactionalOptIn      | Whether the subscriber has opted-in to Transactional SMS messages | Boolean   |          |
| TransactionalOptInDate  | Date, the subscriber, opted-in to Transactional SMS messages      | Date      |          |
| TransactionalOptOutDate | Date, the subscriber, opted out of Transactional SMS messages     | Date      | X        |
| MarketingOptIn          | Whether the subscriber has opted-in to Marketing SMS messages     | Boolean   |          |
| MarketingOptInDate      | Date, the subscriber, opted-in to Marketing SMS messages          | Date      |          |
| MarketingOptOutDate     | Date, the subscriber, opted out of Marketing SMS messages         | Date      | X        |
| SMSCarrierName          | Name of the SMS Carrier used for delivery                         | Text      | X        |

**SQL Query**

```sql
SELECT
      smsSub.SubscriberID
    , smsSub.SubscriberKey
    , smsSub.MobileNumber
    , smsSub.TransactionalOptIn
    , smsSub.TransactionalOptInDate
    , smsSub.TransactionalOptOutDate
    , smsSub.MarketingOptIn
    , smsSub.MarketingOptInDate
    , smsSub.MarketingOptOutDate
    , smsSub.SMSCarrierName
FROM _SubscriberSMS AS smsSub
```

You shouldn't be working with `_SubscriberSMS` Data View.

---

### \_SMSSubscriptionLog

`_SMSSubscriptionLog` Data View stores complete information about subscription status for each Mobile Number. It replaced the unsupported [`_MobileSubscription`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_mobilesubscription) Data View.

**Fields**

| Name                     | Description                                              | Data Type | Nullable |
| ------------------------ | -------------------------------------------------------- | --------- | -------- |
| LogDate                  | The date the subscription is logged                      | Date      | X        |
| SubscriberKey            | The subscriber key for the affected subscriber           | Text      |          |
| MobileSubscriptionID     | The unique ID of the subscription record                 | Number    |          |
| SubscriptionDefinitionID | The unique Keyword ID (`GUID()`)                         | Text      |          |
| MobileNumber             | Mobile number for the subscriber                         | Phone     |          |
| OptOutStatusID           | Whether the subscriber has opted out of SMS messages     | Number    | X        |
| OptOutMethodID           | Method the subscriber used to opt-out of SMS messages    | Number    | X        |
| OptOutDate               | Date, the subscriber, opted out of SMS messages          | Date      | X        |
| OptInStatusID            | Whether the subscriber has opted-in to the SMS message   | Number    |          |
| OptInMethodID            | Method the subscriber used to opt-in to the SMS messages | Number    | X        |
| OptInDate                | Date, the subscriber, opted-in to the SMS messages       | Date      | X        |
| Source                   | The subscription source                                  | Number    | X        |
| CreatedDate              | Date the subscription was created                        | Date      |          |
| ModifiedDate             | Date the subscription was modified                       | Date      |          |

**Field Picklist Values**

**`OptOutStatusID` - 4 values**

| Value | Meaning             |
| ----- | ------------------- |
| 0     | NotOptedOut         |
| 1     | OptedOut            |
| 10    | DeletingNotOptedOut |
| 11    | DeletingOptedOut    |

**`OptOutMethodID` - 5 values (more can come in the future)**

| Value | Meaning                              |
| ----- | ------------------------------------ |
| 4     | Import                               |
| 6     | Application                          |
| 14    | MobileOriginated                     |
| 15    | Suppression                          |
| NULL  | Subscriber texted an Opt-Out Keyword |

**`OptInStatusID` - 6 values**

| Value | Meaning              |
| ----- | -------------------- |
| 0     | NotOptedIn           |
| 1     | OptInPending         |
| 2     | OptedIn              |
| 10    | DeletingNotOptedIn   |
| 11    | DeletingOptInPending |
| 12    | DeletingOptedIn      |

**`OptInMethodID` - 14 values**

| Value | Meaning            |
| ----- | ------------------ |
| 0     | Unspecified        |
| 1     | WebCollect         |
| 2     | API                |
| 3     | FTAF               |
| 4     | Import             |
| 5     | MoveCopy           |
| 6     | Application        |
| 7     | SalesForce         |
| 8     | Segmentation       |
| 9     | GenericExtension   |
| 10    | CustomObject       |
| 11    | RMM                |
| 12    | Mobile Opt-In      |
| 13    | DeviceRegistration |

**`Source` - 5 values**

| Value | Meaning      |
| ----- | ------------ |
| 2     | API          |
| 4     | Import       |
| 6     | Application  |
| 10    | CustomObject |
| 12    | MobileOptIn  |

---

**SQL Query**

```sql
SELECT
      smsSubLog.LogDate
    , smsSubLog.SubscriberKey
    , smsSubLog.MobileSubscriptionID
    , smsSubLog.SubscriptionDefinitionID
    , smsSubLog.MobileNumber
    , smsSubLog.OptOutStatusID
    , smsSubLog.OptOutMethodID
    , smsSubLog.OptOutDate
    , smsSubLog.OptInStatusID
    , smsSubLog.OptInMethodID
    , smsSubLog.OptInDate
    , smsSubLog.Source
    , smsSubLog.CreatedDate
    , smsSubLog.ModifiedDate
FROM _SMSSubscriptionLog AS smsSubLog
```

When working with `_SMSSubscriptionLog` Data View:

1. MCE assigns subscription data to Mobile Number, not particular SubscriberKey or Contact. If you reassign the Phone Number to a different contact - Subscriptions will follow.
2. SubscriberKey will be correctly populated if there is one (and only one) Subscriber with the same Mobile Number. Otherwise, it will have either have a `No MobileAddress record has been found or this mobile number` or `Multiple subscriber keys found for this mobile number` as a value.
3. `SubscriptionDefinitionID` is a GUID, and there is no apparent connection to a specific Keyword. But there are two tricks.
   - [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking) Data View and use `KeywordID` and `SharedKeyword` columns to map the GUID to readable Keyword name. If you cannot find this information there, there is a second option:
   - Go to MobileConnect Contacts, open your test contact and make sure he is subscribed to all your Keywords. Click the Attributes tab and scroll to MobileConnect Data. Click on the `Carrier ID` value. It will open a MobileConnect Subscriptions view - the above Data View in User Interface format. If you check the Keyword column, you will see your MobileConnect Short or Long Code along with Keyword in a readable format. Write it down and click `Edit`. Now you will see the same data, but with Keyword GUID. With those two values, you can use a SQL [`CASE`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-case/#conditional-values-with-case) statement to convert this Data View to a more readable format.

---

### \_SMSMessageTracking

**Fields**

| Name                              | Description                                                                                                                                                                                                                                                                                                                  | Data Type | Nullable |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | -------- |
| MobileMessageTrackingID           | Unique Tracking ID - one for each SMS sent                                                                                                                                                                                                                                                                                   | Number    |          |
| EID                               | Enterprise ID number for the sender                                                                                                                                                                                                                                                                                          | Number    | X        |
| MID                               | Member ID (Business Unit ID)                                                                                                                                                                                                                                                                                                 | Number    | X        |
| Mobile                            | Mobile number for the subscriber                                                                                                                                                                                                                                                                                             | Phone     |          |
| MessageID                         | Unique Mobile Message ID                                                                                                                                                                                                                                                                                                     | Number    |          |
| MessageTypeID                     | Identifies the type of message for the tracking record. Returns 0 when undefined                                                                                                                                                                                                                                             | Number    |          |
| KeywordID                         | Unique identifier for the keyword (GUID)                                                                                                                                                                                                                                                                                     | Text      | X        |
| CodeID                            | Unique identifier for the SMS code (GUID)                                                                                                                                                                                                                                                                                    | Text      | X        |
| ConversationID                    | Unique identifier for the SMS conversation. Currently always null.                                                                                                                                                                                                                                                           | Text      | X        |
| CampaignID                        | The SMS campaign tied to the record                                                                                                                                                                                                                                                                                          | Number    | X        |
| Sent                              | If the message was sent                                                                                                                                                                                                                                                                                                      | Boolean   |          |
| Delivered                         | If the message was delivered                                                                                                                                                                                                                                                                                                 | Boolean   | X        |
| Undelivered                       | Whether the message was delivered successfully or not                                                                                                                                                                                                                                                                        | Boolean   | X        |
| Outbound                          | If the message was outgoing                                                                                                                                                                                                                                                                                                  | Boolean   | X        |
| Inbound                           | If the message was incoming                                                                                                                                                                                                                                                                                                  | Boolean   | X        |
| CreateDateTime                    | The date and time the tracking record was created                                                                                                                                                                                                                                                                            | Date      |          |
| ModifiedDateTime                  | The date and CST time the tracking record was modified                                                                                                                                                                                                                                                                       | Date      |          |
| ActionDateTime                    | The actual date/time the MCE received a delivery or non-delivery event. Timestamps for delivery receipts are not indicative of when a message was received on a handset. The SMS industry does not support read receipts, and the data returned in this view are based on when a delivery receipt is returned to our system. | Date      |          |
| MessageText                       | The text of the message                                                                                                                                                                                                                                                                                                      | Text      | X        |
| IsTest                            | If the message was a test message                                                                                                                                                                                                                                                                                            | Boolean   | X        |
| MobileMessageRecurrenceID         | The ID of the recurrence schedule for the message. Can be used for troubleshooting send issues.                                                                                                                                                                                                                              | Number    | X        |
| ResponseToMobileMessageTrackingID | The tracking ID of the response to the message                                                                                                                                                                                                                                                                               | Number    | X        |
| IsValid                           | Populates to 1 for inbound message and 0 for Outbound message                                                                                                                                                                                                                                                                | Boolean   | X        |
| InvalidationCode                  | Invalidation code for the message. Currently always null.                                                                                                                                                                                                                                                                    | Number    | X        |
| SMSJobID                          | GUID with JobID matching value in [SMS Send Log](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#sms-send-log). Filled only for sends since Spring 2023.                                                                                                            | Text      | X        |
| SMSBatchID                        | Batch ID matching `SmsBatchID` in [SMS Send Log](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#sms-send-log). Filled only for sends since Spring 2023.                                                                                                            | Number    | X        |
| SendDateTime                      | The date and time the message was sent to the aggregator. Accurate to the second, in CST                                                                                                                                                                                                                                     | Date      | X        |
| DeliveredDateTime                 | The date and time MCE received the delivery event. Accurate to the second, in CST. Filled only for successfully delivered messages and empty for all other statuses, including carrier-level acknowledgements, failures and undelivered messages                                                                             | Date      | X        |
| SendID                            | The send ID number for the SMS send                                                                                                                                                                                                                                                                                          | Number    | X        |
| SendSplitID                       | If the message was split, the ID of the split                                                                                                                                                                                                                                                                                | Number    | X        |
| SendSegmentID                     | The ID of the segment tied to the message                                                                                                                                                                                                                                                                                    | Number    | X        |
| SendJobID                         | The job ID for the SMS send                                                                                                                                                                                                                                                                                                  | Number    | X        |
| SendGroupID                       | The group ID for the SMS send                                                                                                                                                                                                                                                                                                | Number    | X        |
| SendPersonID                      | The sendperson ID for the SMS send                                                                                                                                                                                                                                                                                           | Number    | X        |
| SubscriberID                      | The subscriber ID for the affected subscriber. This number represents the unique ID for each subscriber record                                                                                                                                                                                                               | Number    | X        |
| SubscriberKey                     | The subscriber key for the affected subscriber                                                                                                                                                                                                                                                                               | Text      | X        |
| SMSStandardStatusCodeId           | MCE delivery status code                                                                                                                                                                                                                                                                                                     | Number    | X        |
| Description                       | Detailed description of the status code                                                                                                                                                                                                                                                                                      | Text      | X        |
| Name                              | The SMS Message or Journey Activity name                                                                                                                                                                                                                                                                                     | Text      | X        |
| ShortCode                         | The short code or long code used to send your message                                                                                                                                                                                                                                                                        | Text      | X        |
| SharedKeyword                     | The keyword used in your message                                                                                                                                                                                                                                                                                             | Text      | X        |
| Ordinal                           | Represents the parts in a multi-part message. Represented in ascending order starting at 0.                                                                                                                                                                                                                                  | Number    | X        |
| FromName                          | From Name that an individual message was deployed with. Maximum length: 11 characters                                                                                                                                                                                                                                        | Text      | X        |
| ConversationStateID               | Correlates MO/MT messages                                                                                                                                                                                                                                                                                                    | Text      | X        |
| JBDefinitionID                    | Unique identifier for the related journey                                                                                                                                                                                                                                                                                    | Text      | X        |
| JBActivityID                      | Unique identifier for the related journey activity                                                                                                                                                                                                                                                                           | Text      | X        |

**SQL Query**

```sql
SELECT
      smsTracking.MobileMessageTrackingID
    , smsTracking.EID
    , smsTracking.MID
    , smsTracking.Mobile
    , smsTracking.MessageID
    , smsTracking.MessageTypeID
    , smsTracking.KeywordID
    , smsTracking.CodeID
    , smsTracking.ConversationID
    , smsTracking.CampaignID
    , smsTracking.Sent
    , smsTracking.Delivered
    , smsTracking.Undelivered
    , smsTracking.Outbound
    , smsTracking.Inbound
    , smsTracking.CreateDateTime
    , smsTracking.ModifiedDateTime
    , smsTracking.ActionDateTime
    , smsTracking.MessageText
    , smsTracking.IsTest
    , smsTracking.MobileMessageRecurrenceID
    , smsTracking.ResponseToMobileMessageTrackingID
    , smsTracking.IsValid
    , smsTracking.InvalidationCode
    , smsTracking.SMSJobID
    , smsTracking.SMSBatchID
    , smsTracking.SendDateTime
    , smsTracking.DeliveredDateTime
    , smsTracking.SendID
    , smsTracking.SendSplitID
    , smsTracking.SendSegmentID
    , smsTracking.SendJobID
    , smsTracking.SendGroupID
    , smsTracking.SendPersonID
    , smsTracking.SubscriberID
    , smsTracking.SubscriberKey
    , smsTracking.SMSStandardStatusCodeId
    , smsTracking.Description
    , smsTracking.Name
    , smsTracking.ShortCode
    , smsTracking.SharedKeyword
    , smsTracking.Ordinal
    , smsTracking.FromName
    , smsTracking.ConversationStateID
    , smsTracking.JBDefinitionID
    , smsTracking.JBActivityID
FROM _SMSMessageTracking AS smsTracking
```

When working with `_SMSMessageTracking` Data View:

1. If you send one SMS to multiple Subscribers, you will have multiple rows of data with different `MobileMessageTrackingID` but the same `MessageID`. Apart from `MessageID` you may also use the `Name` field that contains the asset name from MobileConnect.
2. `KeywordID` and `CodeID` are GUIDs, but the same table also has the readable versions of those columns - `ShortCode` and `SharedKeyword`. `ShortCode`, despite the name, also displays Long Codes.
3. The fields marked above as boolean (like `Sent`, `Delivered`, `IsTest`, `Outbound`) have the value in the form of a number: `0` = false, `1` = true. Some might also be `null` - for example, if a message was outbound, `Outbound` will have the value of `1`, whereas `Inbound` will be `null`.
4. `MessageText` will not only show you the text you sent in your SMS - it will also display it after personalisation is applied. On the one hand, it is great for debugging, as it allows you to check the final content the user received. On the other hand, you won't be able to assess personalisations used across your messaging.
5. `ResponseToMobileMessageTrackingID` is an excellent way to check customer response. You can make [Self-Join](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#self-join) between inbound `ResponseToMobileMessageTrackingID` and outbound `MobileMessageTrackingID` to output response data in the same line.
6. Some fields in this Data View are filled only under specific conditions:
   - `CampaignID` is populated only when an SMS is sent to Data Extension as Audience or send type is Send to Data Extension. SMS must be connected to a Campaign for the field to be populated.
   - `SendID`, `SendJobID` are populated only for SMS messages sent via Automation Studio's Send SMS Activity or when an SMS is sent to Data Extension as Audience.
   - `SendSplitID`, `SendSegmentID`, `SendGroupID`, `SendPersonID` are populated only when SMS is sent to Data Extension as Audience.
   - `ConversationID` is populated only when a conversation is created with a MO user using AMPScript [`CreateSMSConversation`](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-programmatic-content.meta/mc-programmatic-content/CreateSmsConversation.htm).
7. `Unsub`, `OptIn`, `OptOut` are currently not populated at all. You should pull that data from [`_SMSSubscriptionLog`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smssubscriptionlog).
8. `JBDefinitionID` and `JBActivityID` let you cleanly match SMS data to [`Journey`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_journey) and [`_JourneyActivity`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/#_journeyactivity) Data Views using `VersionID` and `ActivityID` respectively. However, it won't work for old (created before October 2020) SMS Activities - for those you can make a [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) using `Name` field: `ON smsTracking.Name = journeyActivity.ActivityName`.
9. `SMSStandardStatusCodeId` and `Description` are great for understanding your SMS send's current status.
10. `SMSJobID` and `SMSBatchID` are the only way to connect \_SMSMessageTracking Data View to the [SMS Send Log](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#sms-send-log) with a [`JOIN`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) `ON smsTracking.SubscriberID = sendLog.SubID AND smsTracking.SMSJobID = sendLog.SmsJobID AND smsTracking.SMSBatchID = sendLog.SmsBatchID`.

#### SMS Status Codes

| Code | Status                        | Definition                                                                                                                                                                                  |
| ---- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1000 | QueuedToSfmcSendService       | Message queued to internal send service.                                                                                                                                                    |
| 1500 | QueueFailureToSfmcSendService | Message failed to queue to internal send service. Retry your send.                                                                                                                          |
| 1501 | ValidationError               | Internal validation error. Retry your send.                                                                                                                                                 |
| 2000 | DeliveredToAggregator         | Message delivered to the aggregator. The status will be updated when the delivery confirmation comes from the carrier or mobile device. For shared codes, this is the final status.         |
| 2500 | FailedToAggregator            | Message not delivered to the aggregator. Retry your send.                                                                                                                                   |
| 2501 | UnknownToAggregator           | Unknown aggregator error.                                                                                                                                                                   |
| 2600 | ThrottledToAggregator         | Message not accepted by aggregator due to capacity issues. Send will be retried automatically.                                                                                              |
| 3000 | Enroute                       | Message is en route to carrier. Waiting on carrier confirmation.                                                                                                                            |
| 3001 | SentToCarrier                 | Message sent to carrier. Waiting to be accepted by carrier.                                                                                                                                 |
| 3002 | AcceptedByCarrier             | Message accepted by carrier. Waiting for delivery confirmation.                                                                                                                             |
| 3400 | Unknown                       | Unknown error                                                                                                                                                                               |
| 4000 | Delivered                     | Message delivered to mobile device.                                                                                                                                                         |
| 4500 | Undeliverable                 | Message not delivered to mobile device.                                                                                                                                                     |
| 4501 | Expired                       | Message expired. Message exhausted the carrier retry process. Mobile device may be out of carrier range.                                                                                    |
| 4502 | Deleted                       | Message deleted by the carrier.                                                                                                                                                             |
| 4503 | Rejected                      | Message rejected. Carrier may have detected a loop or assumed that message is spam. This status can indicate an administrative or financial problem between the operator and the end-users. |

---

### \_UndeliverableSMS

Stores information about failed message deliveries from MobileConnect.

There might be multiple reasons for the SMS to be undelivered, for example:

- The mobile device is powered off.
- The user is out of range of cellular networks
- The number is for a landline

**Fields**

| Name            | Description                                              | Data Type | Nullable |
| --------------- | -------------------------------------------------------- | --------- | -------- |
| MobileNumber    | Mobile number for the subscriber                         | Phone     |          |
| Undeliverable   | Whether the subscriber is eligible for future deliveries | Boolean   |          |
| BounceCount     | Number of times message was not delivered                | Number    |          |
| FirstBounceDate | Date of the first unsuccessful delivery                  | Date      |          |
| HoldDate        | Date when the subscriber can be used in sends again      | Date      | X        |

**SQL Query**

```sql
SELECT
      undeliverableSMS.MobileNumber
    , undeliverableSMS.Undeliverable
    , undeliverableSMS.BounceCount
    , undeliverableSMS.FirstBounceDate
    , undeliverableSMS.HoldDate
FROM _UndeliverableSMS AS undeliverableSMS
```

When working with `_UndeliverableSMS` Data View:

1. If `Undeliverable` is `TRUE`, check `HoldDate` to know when the number will be reachable again.
2. Monitor this data view and blocklist numbers with significant `BounceCount` values to clean up your database, save money and protect from spamming potential future owners of the recycled phone number.
3. It's impossible to know the actual delivery status for SMS sends - MCE reports only whether the SMS carrier accepted the message. It does not know what happens with it after the carrier takes over. However, most of the SMS messages accepted by carriers are delivered.

## SMS Send Log

The Data Views tell you what happened to each SMS, but not what your data looked like when you sent it. That is the job of the SMS Send Log - a [Feature on Demand](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/features-on-demand/) that logs data about each SMS you send. Ask for both of its parts - the SMSSendLog template and the backend Business Rule that fills it, as without the rule the log stays empty. Then create a Data Extension from the template in Contact Builder and keep it non-sendable.

Don't skip it if you already have an email Send Log. Without the SMS one, MCE may write SMS sends to the email Send Log, which [Salesforce treats as an unsupported bug](https://help.salesforce.com/s/articleView?id=000387998\&type=1).

The template comes with these fields:

| Name               | Description                                                                                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SmsJobID           | GUID of the SMS job. Matches `SMSJobID` in [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking)                          |
| SmsTriggeredSendID | ID of the triggered send                                                                                                                                                                                                  |
| SmsBatchID         | ID of the batch. Matches `SMSBatchID` in [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking)                            |
| SubID              | ID of the subscriber who got the message. Matches `SubscriberID` in [`_SMSMessageTracking`](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mobile-connect-data-views/#_smsmessagetracking) |

The names come from the current template. If you created your SMS Send Log in the past, its batch field might be called `BatchID` - so if the query below fails, check that name in your log Data Extension first.

You can also add your own fields to log more. Whenever a field name matches a list attribute or a field of the sending Data Extension, MCE writes its value at send time. The email Send Log works the same way, so my [Enhanced Send Log](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/enhanced-send-log/) article has ideas worth trying here, especially the [Custom Send Log](https://mateuszdabrowski.pldocs/salesforce/marketing-cloud-engagement/config/enhanced-send-log/#custom-send-log) part on choosing extra fields. However, the SMS documentation mentions only list attributes and Data Extension fields, so test AMPscript variables with an SMS send before you rely on them.

Since Spring 2023, `_SMSMessageTracking` has the `SMSJobID` and `SMSBatchID` fields, so you can match each logged send with its tracking data. Both fields are empty for older sends, so those will not match:

```sql title="SMS Send Log with tracking data"
SELECT
      sendLog.SubID
    , sendLog.SmsJobID
    , smsTracking.Mobile
    , smsTracking.Name
    , smsTracking.Delivered
    , smsTracking.ActionDateTime
FROM [SMS Send Log]                 AS sendLog
    INNER JOIN _SMSMessageTracking  AS smsTracking
        ON smsTracking.SubscriberID = sendLog.SubID
        AND smsTracking.SMSJobID = sendLog.SmsJobID
        AND smsTracking.SMSBatchID = sendLog.SmsBatchID
```

Replace `[SMS Send Log]` with the name of your Data Extension and add your custom fields to the `SELECT`.
