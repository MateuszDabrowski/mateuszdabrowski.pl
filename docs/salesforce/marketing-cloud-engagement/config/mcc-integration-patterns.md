# MCC Integration Patterns

> Marketing Cloud Connect Architecture: Single-Org, Multi-Org and everything in between. Integrate Salesforce CRM and Marketing Cloud Engagement the right way.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-09  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Marketing Cloud Connect Basics

So you have Salesforce CRM & Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) and want to integrate them to create data-driven, personalised customer engagement. Perfect idea, but don't start without thorough planning.

Unfortunately, MCE (Marketing Cloud Engagement) is not (yet?) on the same Lightning Platform as the Salesforce CRM (be it Sales Cloud, Service Cloud, Health Cloud or what-have-you). It means that the data from one tool is not available out-of-the-box in the other for instant use.

Fortunately, an out-of-the-box integration suite made by Salesforce called Marketing Cloud Connect (MCC) lets you use those tools in tandem. It offers many features ranging from simple data sync between the platforms, through [dedicated Journey Builder activities](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/webinars/mce-salesforce-data-in-journey-builder/) and AMPScript functions, to reporting feedback loop and extended marketing features for the CRM. Using it also means no need for custom API calls eating up the [licence limits](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/licence-limits/#yearly-api-calls).

The connector is flexible and provides a wide range of configuration options to meet your organisation's needs. That's perfect, but it also means you must architect how you want the connection to work. It is especially true for the very initial step of deciding on the integration approach between the CRM(s) and MCE(s), as configuration won't be (easily or even at all) reversible after the initial choice is made.

In this article, I will share quirks and features of possible integration patterns and help you make the right choice from the start. Let's dive in.

### Single-Org vs Multi-Org

When discussing Marketing Cloud Connect, the key thing to understand is the difference between Single-Org and Multi-Org Marketing Cloud Engagement configuration and their limits.

By default, each MCE instance is configured as a Single-Org. It means it can connect to only one Salesforce CRM Org. The integration is done on MCE's Parent Business Unit level, and benefits are shared across all available Business Units. It's a straightforward setup with two fundamental limitations: only one CRM Org can be integrated, and all Business Units have access to the same integration scope (data, permissions, features).

> **Note: You Should Know**
>
> If you don't see some MCC features on Child Business Units on integrated Single-Org - create a Salesforce Support ticket. Some of the inheritance rules need to be enabled on the backend. It should be applied out-of-the-box, but sometimes it needs one more push.

In most cases, when one of those limitations is against the business needs, the solution is to go Multi-Org. However, take that decision seriously - Multi-Org configuration can be enabled only by Salesforce Support, and **it is not reversible** (it is so important, I will repeat it few times in this article). Multi-Org has some limitations, and the only way to return to Single-Org is to get a completely new Salesforce MCE Account.

| Key differences                                              | Single-Org              | Multi-Org                   |
| ------------------------------------------------------------ | ----------------------- | --------------------------- |
| Integrated SF CRM Orgs                                       | 1                       | 1 or many                   |
| Integrated MCE Business Units                                | All                     | Any or All                  |
| Connected SF Integration Users                               | 1                       | 1 or many                   |
| Integrated MCE Business Units per single SF Integration User | All                     | Up to 5                     |
| Synchronised Data Extension Configuration and Filtering      | Shared                  | Shared per Integration User |
| Synchronised Data Extension Visibility                       | Parent only or All      | All integrated              |
| Shared Data Extension                                        | Supported               | Supported                   |
| Shared Salesforce Data Extension                             | Supported               | Not Supported               |
| Profile/Preference Center                                    | Standard or Custom      | Custom only                 |
| Profile Attributes CRM Sync                                  | Automatic               | Custom Automation only      |
| Web Collect                                                  | Supported               | Not Supported               |
| Disconnecting MCC Integration                                | On Parent for whole MCE | On per Business Unit basis  |

### Additional MCC Considerations

On top of the differences showcased above, there are a few other things that you should keep in mind:

1. You can change Single-Org to Multi-Org anytime (existing integration will stay at Parent BU). You cannot change Multi-Org to Single-Org.
2. All Contact, Lead and User Synchronized Data Extensions records will be automatically added to the All Contacts list and counted against your [licence limit](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/licence-limits/#contacts).
3. With Multi-Org, you need to manage the duplicate Subscribers risk. If the same Contact, Lead or User exists in multiple integrated SF Orgs, it will have a different Contact ID in each of them and thus will be created as a separate Contact in MCE.
4. You can only partially limit access to data between Business Units. There are some options to make data belonging to other BUs harder to see (like All Subscribers List filters or denied Shared Data Extensions permissions). Still, in the end, someone determined will be able to access the data, for example, through AMPScript/SSJS/SQL. The only currently available approach to fully silo the data is to have separate Salesforce MCE Accounts.
5. You cannot connect multiple Salesforce CRM Orgs to a single MCE Business Unit (unless you do it partially via the [API](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#api-extended-single-org-setup) or using [merge org pattern](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#merge-org-setup)).
6. You cannot connect one Salesforce CRM Org to multiple MCE Accounts (separate MCEs) using Marketing Cloud Connect.
7. You cannot use the free API-only Salesforce CRM Integration Users - Marketing Cloud Connect requires full Salesforce System Administrator licences for the Integration Users.

## Marketing Cloud Connect Patterns

With a high-level overview and fundamental limitations covered, let's discuss various possible integration patterns with their pros, cons and best-matched use cases.

### Single-Org Patterns

The default Salesforce MCE configuration allows you to connect all Business Units to a single Salesforce CRM Org using the official Marketing Cloud Connect integration tool.

#### Single Business Unit Single-Org Setup

![Left to right: Salesforce CRM is linked to its CRM Integration User, which syncs both ways through Marketing Cloud Connect (labelled MCC), drawn dashed with arrows at both ends, with the MCE Integration User inside Marketing Cloud Engagement. The MCE Integration User is linked to the only Business Unit.](https://mateuszdabrowski.pl/img/article/article-image-mcc-single-bu-single-org-light.webp)

Diagram: one Salesforce CRM Org connects through Marketing Cloud Connect to a single MCE Business Unit. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3ZZdT9swFIb_imd2wSancz5IQi-YRoEJqdUkPrSLwYVJQxPRpshxYDDx3_fajksrWBUGN1sjJY194nPO4-PX_kVvaN9nVOBB_V7Ie5wyuqMpAMg0J7tNDZx1TU6rUhHb6GGOyHGuMIXMhC1kVpQKPBuZo6nFOdLMXS5ftdcB7f-wvmdZ3n7rZpDRa23yk_ajOGL0jvaDCAHWuvEWjWHAaIFYkxit97TPtZ-qEdPj8h5ulGzgZR8O9NiHpxjvosHN1DdCNpC8WZZ5tc3honH_5nLiTQN6DmPtbFffLhGZnFyITd-PGfEDX98SRsAn_YBhj9C_kUTJdnKAt--Iq7eFYJWcX-V7oi6ElFgVfVrZ1HowQPxMPxD-VLs4QbdRDIUwyGA6b8Zkv5ogTLO0GT2AdczoR9glXE-LDupGyE3PUygq71oiKXmnwwE1fwHt4YFZyJmcPUJeWgePqAP7UcqXSPtxakgngQUdcM6X0SCX1KSS2og2_L0kHGw7KIs3CwVjfNNfFTLXxp0K9ozWAmJ4OcdK88_opx26zOx40UcGR6OWU2I5xeC0kr8phLUE3gRBaH5_qIu_Q9DUuXySOxImh5XKJ9IoDDmF0ToCbimsIxBtx_8QgdFgvxMBRt-1MuNYGDlYByJ-ExAH8W64teVALN5eAyJrcDCYeTMnFk-grIh0NxrddbGF1m6KvWFZXVGDIuQcO8dib3G1dj2X-gP98GQ5KdTKpmNmYdlkml8aC4O00rfntVUJOcndEQtWZgChCpiMdV0QjmtIPD8gTitb8V0dz2q0d1uOVWHnRON5r4fcMcUxElUhFNLVUWWuHQeWapyPMcAX3STFuGxQI-lr2PLObK2Sryfr1O6_gvtSpP5LkHYo1-eKuitUe1RcC9WLDdXI0OUkJvf09eX4Gf0pidA3NOct6BvvRUEb8Mmjkg5aqQjh8xzXw28)

It is your choice if you have:

- one Salesforce CRM Org and
- one MCE Business Unit

Keep it simple and rejoice in straightforward architecture with no limitations.

#### Multiple Business Units Single-Org Setup

![Left to right: Salesforce CRM is linked to its CRM Integration User, which syncs both ways through Marketing Cloud Connect (labelled MCC), drawn dashed, with the MCE Integration User inside Marketing Cloud Engagement. The MCE Integration User is linked to the Parent Business Unit, and dotted arrows lead from it to Child Business Units 1, 2 and (n), which share its integration.](https://mateuszdabrowski.pl/img/article/article-image-mcc-multiple-bu-single-org-light.webp)

Diagram: one Salesforce CRM Org connects through Marketing Cloud Connect to the Parent Business Unit, which shares the integration with every Child Business Unit. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3Zhdb5swFIb_iufuop0gw4ZAwkWnNf1QpUabmla7WHtBExpQCakMtGun_Pe9toEmahaRNjdpIplgjo99Hr8cDvlLH6jPDBrgQFnLtloWNeg-TvpFkscgRw6KDECzjFymcZ6RAUAloYltIoMwxy4aauWBGEZxDqSFCNFVEu1L7FU4J3LiHvV_6-knw7AcW22iQe-lyR_qO65j0CfqcwdrzGTnI_Vdp2PQiPq2a6H3mfqWnCctgmQQP2OaXBSY5QgTSN-nl9JfIKT0DHpTMNVy1dpolfARiKJnToZDc1JGbN4UZqajnIqxmfC1rNfz7axl3abXMJc4DmRzC3ZifBPsMuYahHEmG88g2MTOHhyf4_qO53hd7xhnv7DRrTZw5mJ6Fx4GWRQIgVvXp6mG34IBN_ADBwBO5BQXUgkyreVYBukl02JEjtIxFjrRYI9h7Rr0C-w8S2pHLuohELummUP55r1AWOJJLgf7yuptnc0MLYOhmLzIYO5mfRED14OYx-fEwFwtBtUJLXDLsubZIJiOiqWjl7TDDj27162o1GeaCnz8kKMiEUrjRrfVFc0CpOzbKfIBu6Jf9-k8tEF9jfTO-yUoT4NyAWoBgNLqSgSbYWCrz3-U8TYGRRaKV8EjYnKa5uFYqERILmG0CkF1u65C4HTdbULQ7x01QmDQT2UurGDUOWsVDXczNI7dA7vdrmjUZ--hMSxQxUzMSZU0XpH5qeJbfKw0I6OT-CosXZnAgKVjbRuVXhQno0UohDXFwhti2UK1LOPCm3KxG3LhrvMRuOyme83IrFf7KIJlTdw6i9M7qrDYloXCsS4t65JrKuQAeTBFPI7yhZqzTm7zZkl4q6wU4lQ2yyuXPBDjsHrLgpVyEOQRTEYy5RIL3zNiMk6qSqQsbRb96QrIfIxHGKv2SEL6LF3uK7X0gzQKcoQsVzWs-vHOko7CERx8l10iGMUFNNN5H2G7MeGl7F4j1llyfb7vZvAN1zmRFe3baTibp8G3l0Z78zTs7aVhNaah3ylWo6jK7g-ViNaHytaB2iDBL3sMNMWq_1tZidV0FVdH8bWIS57pbCPi7Chxnql_J1AeWC2Hlwu-eCnpe-Xj1cac1_jO_gE)

It might be your choice if you have:

- one Salesforce CRM Org and
- multiple MCE Business Units

It is perfect if you are ok with all Business Units having the same configuration and filters applied. It brings simplicity and unlimited Business Unit scaling.

However, if you need to have different objects or scopes of Contacts/Leads/Users synchronised to each Business Unit, you will have to go with [Filtered Multi-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#filtered-multi-org-setup). Keep in mind that by doing so, you will:

- need separate Integration Users for each version of configuration/filtering
- loose possibility to hide Synchronized Data Extensions on Child Business Units
- loose Shared Salesforce Data Extensions
- loose Standard Profile Center
- loose Web Collect

And as going Multi-Org is non-reversible, you should be 110% certain that custom configuration/filters are worth it.

#### API Extended Single-Org Setup

![Left to right: Salesforce CRM is linked to its CRM Integration User, which syncs both ways through Marketing Cloud Connect (labelled MCC), drawn dashed, with the MCE Integration User inside Marketing Cloud Engagement. The MCE Integration User is linked to the Parent Business Unit, and dotted arrows lead from it to Child Business Units 1, 2 and (n) and to the Child Dev Business Unit. Below, a separate Salesforce CRM Dev Org exchanges data with the Child Dev Business Unit directly through an API Integration, drawn dashed with arrows at both ends, without Marketing Cloud Connect.](https://mateuszdabrowski.pl/img/article/article-image-mcc-api-extended-single-org-light.webp)

Diagram: the production CRM Org uses Marketing Cloud Connect for the Parent Business Unit, and a CRM Dev Org reaches the Child Dev Business Unit through a custom API. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3ZhbT9swFMe_imf2wKaki5PUSfvABAUmJKohCtrD4CG0oYloU-Qm3KZ-9_3tXGhHFyWlLwEkp7GPL-fn4-Nz8oc-0C7TqIcHZS3LaBlUo3t42T87IUdPsR-N_BEZgM7E17E3ZODH2DpNLdcTwyCMwTERPqoyjH3JOtfhh5ytR7u_0zmnQz_rm--cRu-lyBPt2tzW6DPtmjYWNpeVj7TLbVejARrbJmpfaNeQ80SJNxmEL5gmFglmOcIEcuyTSzmeJ6S9afQmYao0VWmp0kapbB7qKHD6dDjUvftQ9zNl9Xmq7EyM9YlZT9yqJ15zMe164pxeQ15yPJDFLaCL8Y23yxjXCDOZLByNYMvdLxj5HO07ju10nGO8_YJZtNrYh1jM7vxDbx54QuCgd2mU7loLAqaGH3hgZyZyigs0KycYYxmkN5klI3IUjbHSabojx5DmGv0KOceQliYX9eCJXV2PoYN-L6CXeJbLgUGwwh4WCy21n6GYvtrP0tF-tSIz68TcJStiPLUiJzMi0zCMZTZQxlW6uOmSdtihY_U6OZXiLaWCMX7KXoHwpXClQ3hF5x4c_O0M3oNd0W97dBnaoGgjvfN-BspJQXGAWgGgjLwUwXYYWOrvP5axGYNk7os3ykNjchLF_lgot0kuIVSGID_nZQjsDm8Sgn7vqBICjX7KnGgOo3B2ZTT4dmgc8wOr3c5pFG_voTFMEPNM9WnuNN6QOVP6kYMEng3BB7mMwrgamdT7l2HpSAcGLK7RNCq9IJyMVqEQVhWLWRELUwgaz8WsysWqyMXk9kfgsht9qUrGrkjGavNmkjn0HzZxMbiM0bNaQGLz5gYkig-C_7JbuWZQrYhliVbrNIzuqOJgGQaykSJfKUL6mZAd5EMX4TiIVxKZ4g5cFpv4t0pKMY1ksT7AjT0x9vPUHVJqAC8OIDKSNzMx8H9KdGaSPGDNIuDV8dJAWX8MR-irNkVazGc55J6yjr4XBV4MleWqhnk9EmHJBwPsyyrhjcIERuKuM7eaiUg1xGvhvWWc3qb1Ab8bwne0m0R6oHfgsLePw2wwjvb2cVgNxsG3j8NuMA6jMo40Gy9nkSesH8o3b0CV1aFa4dJbdzVW5Zp-xCzlqnMF1laADcLJC11sxTxdZZ6n6osgQiSjZZvZgi9es-FeFmlYmPN6A9hOHdhpCFf3RN_MYkSWjaNt_Qtbfudd-vSwAv56sfgL)

It might (but shouldn't) be your choice if you have:

- one production Salesforce CRM Org and
- one developer Salesforce CRM Org and
- multiple MCE Business Units

I wouldn't recommend this approach. In most cases, it is much better to either go with [Basic Multi-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#basic-multi-org-setup) or [Multiple BU Single-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#multiple-business-units-single-org-setup) and have test data in production CRM.

When might this pattern be the right one for you?

1. You have dozens of MCE Business Units.
2. You want to use only one Integration User.
3. You want to avoid having dev/test data on production SF CRM.

However, calculate the implementation cost of custom API integration and check the API licence limits, as you might find that going with Multi-Org will be better and cheaper in the end.

Additionally, this approach pushes both test and production data to your Dev & Test Business Unit (as you cannot limit the Single-Org MCC integration scope), which creates a risk of sending test assets to actual customers.

#### Merge-Org Setup

![Left to right: Salesforce CRM Orgs 1, 2 and 3 each feed the Salesforce CRM Merge Org, which is linked to the CRM Merge Org Integration User. That user syncs both ways through Marketing Cloud Connect (labelled MCC), drawn dashed, with the MCE Integration User inside Marketing Cloud Engagement, which is linked to the Parent Business Unit. Dotted arrows lead from the Parent Business Unit to Child Business Units 1, 2 and (n), which share its integration.](https://mateuszdabrowski.pl/img/article/article-image-mcc-merge-org-light.webp)

Diagram: three Salesforce CRM Orgs feed one Merge Org, and only the Merge Org connects through Marketing Cloud Connect to the Parent Business Unit and its children. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3Zhfb5swEMC_iufuoZ0gsw0BkodOa9pOlRpt6h_tYe0DTWhATUjlQLt2ynffnYE0URg4a7SNNZIp5rB9vzuf7_hBH2iXG9SHC-Uti7UYNeg-3PQDOQpMsAY5DxIwlqEW6MtBGCVALpUBdOXg-ki3WPUnHL9Hu9-yWSaDIH-3sJVB71HkO-06HjPoE-0KG5Yyw85H6LQ9g4a0azMPep9pl-E8ceqPz6NnmCaRKcxyBBPg2CeXOJ4v0cMMepNy1QrVWtAq_x4HpoJkTgYDc6IUm8qROW7XCTh1Am6dgEevQQJVO8DmFjjI0Y2_y7ljEC44Nq5BgLu3B2OdwfMd13Y77jHcfQXbtNqAJpHTu-DQn4W-lLDbujTOQLZAQBjwD1wA1hinuEDjYSRKwDKkN56mQ3IUj2BtkwzSMUg7Bn0Hci5Dc-OiHny5a5oJOKt5L0ET-YTLARtxuzDRfG5kJh3ICX-x6dIGe7GsyN7y2JJhuZMZ1svtKhhjy2xAGU_p4mVL2uGHrtXrFFQWdxkVGOMzvhXKAIW1dsIVnfkQZW-nsIX5FX2_T5ehnS-ekd5Zn6Dr8xyXm-FyANcKBqGHgSuVG8xB1HCw9DiIjtNsDlYVB7Xra0Gw5nuEOhqQR41XqNhcRcPeDg1L_f0iev4ejXQWyDUMK7qTkzgJRlKd9OQSxCtdIz-oqmC4GMmbA6PfO9JCYNA3eRZQwFic1lU0OtuhcewcWO12QWNx9xoagxTS9Ik5KY7YNTJflH7kIJ1BIjqbkcs4SvTIZOlLFRbOhbeFk_VvYOmF0Xi4SqX8fC3jInS5NNBfysAIXTCWLphXnr3_CpjdeE8PTW3ir6jlpV7rNIrvqCJhMQb10KJiWpQYU4kv4MWU0ShMVkqpRUhbFhsHt0pKUY2xKc_uEx_WVXw8ACk1gJ-EIDLEQEsY_E6JyQUpsvU8_V8dL6sSzMdoCO8qsyCXtzjkvvKQvh-HfgIq46oGRT-U4vEwGMIAH7FL-sMoBTfxNobqaEMtxbVONQuHmyN9tdof4LkgNt0QgLt9AKJRALztA7AaBYBpA8hr6Gr1i4rijwPQUpZvoqxouLJiE2Wthitr6R-PJXqsa1vUgv_V6ahF0t7EbTQSjbJ0RJdk9um6kqTpKJS2QsqIQ57pfCux1FOx9FR9FYbUlLVskS_44qWg7OWZnQVzXsNv_hM)

It might be your choice if you have:

- multiple Salesforce CRM Orgs and
- single MCE with one or many Business Units

This approach moves the complexity from Marketing Cloud Connect to Salesforce CRM. Using one SF Org as a Merge Org where the data from multiple other Orgs is synchronised, we can create simple MCC Single-Org integration covering all available Business Units.

Of course, it has (considerable) drawbacks:

1. Cost & Complexity - you need to have (and integrate into the data pipeline) yet another Salesforce CRM Org to serve as a Merge Org.
2. Real-timeness - as there is an additional step in the integration (Merge Org), the data sync loop will be slower.

Due to the above, I would only consider this approach when you need data from multiple Salesforce CRMs in a single Business Unit and full support for Marketing Cloud Connect features (f.e. SF Journey Builder Activities and Entries).

### Multi-Org Patterns

The optional Salesforce MCE configuration allows you to connect multiple Salesforce CRM Orgs to various Business Units or differentiate synchronised data filters on each Business Unit. You can enable it with a Support request but keep in mind it is not reversible - once it's switched on, there is no going back to Single-Org.

#### Basic Multi-Org Setup

![Two connections into one Marketing Cloud Engagement account, left to right. Salesforce CRM Org 1 is linked to the CRM Org 1 Integration User, which syncs both ways through Marketing Cloud Connect (labelled MCC), drawn dashed, with an MCE Integration User linked to the Parent Business Unit and to Child Business Units 1, 2 and 3. Below, the Salesforce CRM Dev Org is linked to the CRM Dev Org Integration User, which has its own Marketing Cloud Connect to a second MCE Integration User, linked to the Child Dev Business Unit.](https://mateuszdabrowski.pl/img/article/article-image-mcc-basic-multi-org-light.webp)

Diagram: CRM Org 1 connects to the Parent and Child Business Units 1 to 3, and the CRM Dev Org has its own connection to the Child Dev Business Unit. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7ZndT9swEMD_Fc_sgU1JFztpkvaBaRSYkKg28aE9DB5CGpqINK2cBAZT__fdOR-0oivuhzYV2kpO45zt8-_Ovpz7m97RNtOoBxfKGqbRMKhG91AvL4180s3jLNLBJuQsyMBkmlTTE34YZcAvFwFUlfi6yLjS_SuO0qHtn8VYAz8o21YW0-gIRX7RtmVbGn2gbW6BQilW3kOl5Wo0pG1b1j7StoHjJLkXn0WPMEwmchjlEAbAvtnxBerhB1z-GHkCPU6j1zmTJZelKUsLSun1caBLdPrA9_VrnK4-kNMdir4eK4o11cRsNTFHTcylVyCHpPaxuAGson_t7TJma4RxhoWjETCm-wF6PIXnO47ltJwjuPsBBm80gXQmhrfBgZeGnhCwhNs0KezSAAGuwQ-4APsYhziHx3J7y8DQpBMP8x45TPqg4aAgfQTStkY_gpxjoA-hUnee2NX1DFaAPhIwH_GA6oDJWW3x8VgrPMQXA_bkIhOr9slReNWKTzgKswtHcd3CT7hhGJNwYDaunIxb6LTDDhyz06qw1HcFFujjG7YKRYDCSuvrkqYe7N03Q9gY2CX9tEcnqZ3Vz0jntEtwKbGSl1PwsoHXFIeD4E6NRJNtMAmYJdJ4gUWxsueyWI9bmPLzl9WyHIw8DcQzCrUTkOMkC_pChgpyAaIve4UyixUd41-yKN1gIRr1jj-PhdWyN8kvup1DJQYafVfG0wkaXJnGhnjG8jTq2D-PhoMBDmi4xiowjux9s9msYNR3q8Dwc8gBBvqgCrXPwHyX0yP7eQpvuWlKLpIoUwNTvAupUGGSwEZh6YRR3JumMjvMzuLCFbnwlv0auHBVLqYiF8uwXgMXU5WLpchlxb32_3HBmLzEDqOYVUl0ZY7dOImSWyp5mIYBiWidqtYxfjQU2AIvuoj6YTaVxNbb_aRYHNxIKQk3wWJ2CpR5oh9UxzYgJTvwshBEehiEiAHfE6IzTqqUpsyRpvsrUin9PupBW2kdxPMeu9yTftL1ktDLYM6olV_Vi2Ge9IIedPAFq4TXi3LwFndJts11sy0ixhasvX6wfAu2PO5YM1hzC1YeEC0AliuBtbZgAayhDLY8z5qPtT7geFVkF-DJFuFZnIu9SLQ6KHmrTPlCPqqw-GduvqpEiz9M5hLVbYnUkmgNYpNHuvri_gzPXYK71on8FwJezo2GxUuFz58OGjrly60JY14tgNlc0HXVQPO3AvpqPP4D)

It might be your choice if you have:

- one production Salesforce CRM Org and
- one developer Salesforce CRM Org and
- multiple MCE Business Units

This pattern covers one of the most popular Multi-Org setups where you have between one and five production Business Units connected to the production Salesforce CRM Org and want a complete testing suite with dedicated Dev & Test Business Unit connected to a SF CRM Dev Org. It is the closest you can get to CI/CD due to the lack of a true MCE sandbox offering.

It is a much cleaner approach than the [API Extended Single-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#api-extended-single-org-setup), and it doesn't have significant cons other than standard [Multi-Org limitations](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#single-org-vs-multi-org).

If you have more than five production Business Units or need different data filters per each production Business Unit, you will need to go with [Filtered Multi-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#filtered-multi-org-setup) instead.

#### Complex Multi-Org Setup

![Three connections into one Marketing Cloud Engagement account, left to right. Salesforce CRM Org 1 is linked to the CRM Org 1 Integration User, which syncs both ways through Marketing Cloud Connect (labelled MCC), drawn dashed, with an MCE Integration User linked to the Parent Business Unit. Salesforce CRM Org 2 connects the same way, through the CRM Org 2 Integration User and a second MCE Integration User, to Child Business Units 1 and 2. The Salesforce CRM Dev Org connects through the CRM Dev Org Integration User and a third MCE Integration User to Child Business Unit 3. Child Business Unit 4 has no connection.](https://mateuszdabrowski.pl/img/article/article-image-mcc-complex-multi-org-light.webp)

Diagram: CRM Org 1 connects to the Parent Business Unit, CRM Org 2 to Child Business Units 1 and 2, and the CRM Dev Org to Child Business Unit 3. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7Zlbb5swFID_iufuoZsgw4YAyUOnlbZTpUabetEe1j5QQgMqIZED6WXKf9-xDSRRs8Q0VbW0aSUD5uDLdy4cTv7gMW4TDftwwKRhGg0Da3gPLrwB53aPOnmSxTpoBZ2FGShNEwv1WRDFGRDMWQhdBcAOp1yu_jufx8Pt33K2fhAWz5Y60_CQi9zjtmVbGn7AbWrBkka88w46LVfDEW7bovcRtw0-T5r7yVn8CNNkLIdZDmECPjY5vuDrCEJanpjiZOgzbnwavs6JaKloTdFa0AoHSEJdUNT7QaAHcud6X-x8wHp6YqsKOqqCrqpgC1-BJGeyz5sbAMh61_4uIbaGCCW8cTQEinM_wZincH_HsZyWcwRXv0C5jSYwzdjgNjzwR5HPGLhrG6dSAw0QoBqcwAEoJ3yKc7gtQlkGKkVeMsi76DDtwRr7EuURSNsa_gxyjsHthS9q7LNdXc_A2vUhgx2xB74cUC6pdDuZaNIWAtYnU2OY8dCpSVD5lGvMWASxpUW4rjQIahjGLBvYjCv24sol7ZADx_RaJZXqSlKBMX7wpyIWcmElV7rEIx_C9M0AYgC5xF_28Cy0s-oe8k47iPsMKXA5EpcNuOYwUDUM1KKbzYGu4HAQjtVIWIa1uSRgl5zGChYylC1l8SLeYYq_f8SM57HIRyF7AqHyBXScZmGPiZcjugDRVc6hDGJN_3htErQuCTAcZRZreshrsij8oRaN6l2_jIXVsjfIQTreoRICDX8oEqkZGFQZxoY4yVo0TGUaG-Imz6dRZb7LaDg8-1vbUY7sfbPZLGFUV-vACHL4GO7r_TIPfQLmp9ge2s9H8Lk3GqGLNM7UwMgvARUqRBDYKCxeFCfdeSqLk9BFXKgiF9qy3wIXqsrFVOSyZkz5X7iYqlwsRS5NQt8CF0uNi3JFQaArik2Nkzi9xYKHaRhEm9ZsqoRnOGD8CX7QWdyLsrlqThXuZ8WS8EZICbgpbxbXBzKf9cKyfglSYgA_i0Cky19CyID_E6QTisrv_aKAMD-erDPod3EXnhXa4YA-8iH3hJ10_DTyM9gzX1VQ9rNBnnbDLgzwjXcxvxvnYC3us-k6dehSBbrynbFFKwtXL4yWbtEWpb4aaE0ltOYWrUBrKKMtapPLwVZVmjfFthZRUocoVSFK3zlRWoeoLJiuZFoWjt4vVbOW5ysE1YX5mCpT-fPhUqa6LaBaAq6BbPSI1w-aX-G-KxLYE_GLHGToRsOixYLPp9UGr8hxTZjzqhZoq1ZAUANNt6Cfgm7WjBNqqM33gvpqMvkL)

It might be your choice if you have:

- multiple Salesforce CRM Orgs and
- multiple MCE Business Units

This pattern is where Multi-Org truly shines. Multiple CRMs (production, sandbox or dev) and multiple Business Units connected in various configurations - a prevalent approach for enterprises where each country or brand can have a separate CRM and dedicated MCE Business Unit.

You can plan 1 CRM to 1 BU integrations, 1 CRM to multiple Business Units integrations and even keep some Business Units not integrated (for example, for markets using non-SF CRMs). This flexibility results in complexity, as each integration will require a separate configuration, connection and data pipeline.

If you want to connect more than five production Business Units to a single CRM within this setup, you will need to mix this approach with [Filtered Multi-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#filtered-multi-org-setup).

#### Filtered Multi-Org Setup

![Salesforce CRM Org 1 is linked to three integration users, CRM Org 1 Integration Users A, B and C. Each syncs both ways through its own Marketing Cloud Connect, drawn dashed and labelled MCC Filter A, MCC Filter B and MCC Filter C, with its own MCE Integration User inside Marketing Cloud Engagement, and those are linked to the Parent Business Unit, Child Business Unit 1 and Child Business Unit 2 in that order. Below, the Salesforce CRM Dev Org is linked to the CRM Dev Org Integration User, which syncs through an unfiltered Marketing Cloud Connect with a fourth MCE Integration User and Child Business Unit 3.](https://mateuszdabrowski.pl/img/article/article-image-mcc-filtered-multi-org-light.webp)

Diagram: CRM Org 1 uses three filtered connections for the Parent and Child Business Units 1 and 2, and the CRM Dev Org connects to Child Business Unit 3. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7dlbb5swFADgv-K5e-gmyLAhQPLQKaHtVKnRpl60h7UPFEiCRkjlQLt2yn_fsbkkUbPEhGprmrYSJGCw_dkc4OQ3vsNtomAXVpg0dK2hYQUf8G6HURKwwEe9NEpCFYYFnQcJjJoiWuoybxgmQJiyADblgj3OXDT_C6_Iwe0fWXUjL8iPLQZNwbe8yC_cNmxbwQ-4TQ1o04RvvIeNOlXwELebxIStj7it8Xri1I3Ow0eoJmEp1HIEFfBzk5NL3g4voMUHvfhgiA-3LuPTUME3KRFLKpY6LMVFEAWqkFRHnqf2896rI9H7MRuokS1dsiVdkmjyRQm-hrIcp8sXfZBkgxt3nxBTQYQSvrAUBENof4CznsH-PcuwWtYxfPsOw9xoAm7Cxj-DQ3cydBmDC7eN42woGlAAvBW-Au6IV3EBu0VQS2BskRONUx8dxQNo5SijPIbSpoI_QjlL413hjbpz2b6qJjDv1VsGfWIPvDkwysQoBnk6VbJJ4bERmc2KuWt1NjdodhSx7bm5QUxbzA2xEaYG1TRtHgd6Y4vO2Fmb9sihpTutgqX8lrHAOb7yo4Ys4IWlrqorPHEhYvfHEA7IFf50gOfVzst9yDnrIX71kNzLyrxM8FpwOAzu5CQMzdheCegl11hj0VkroQkKW6sjoYu_v1wqm0mkk4A9IShnADqJk2DAxN0BXUJR1FkD0ZWEqHl1vACJ7hoJR1KCtswtl3DWBwpxQ5PRqBkr_qVGHhmeeKzSKO_7qyyadJuCRc85kiJQ8Lv8oWoOg0pjbEnAqKWhS2tsSdCopWFIa2xJ0Nhco3wVWKVhPUvYODa7erNZYJTf6mB46SQZj9RR8WD-BOab6B7qphN4E55M0GUcJnIw2auRjErN-PE_WJxhGPmLKssfype5UEmXmpHkpbhQWRdd0qVmTHkpLrqci3xCQdjlCafGaRj_xAJE1zSizPI25XPO7ZjxI_hKZeFgmCxkdMq4Nl8sCvqilNCN-WJ5ZiBx2SAocphQSpzATYZQxOfRFmnwf4pUQlHxpp-nDhbPl2UY1PvQh2PF8HCh9_yUB2Ki9Nx46CbQZ94qr9jOxmnsBz6coMM3MdcPU5gu9ua8rSq8VII3i45vtkXeShpXl8Klb7hlpq8CriGFq7_hZrjyEzfPTa6WzZNVr4q24mx9dtDuboPSZwd1dhtUrwKapeHXkhZJuB1mNaqwdtaiLn3GlSXNfpZdSaqawtQQthoy0SOufw_6DPttxCVOxQ-d8NqjNQyaN_hilqpwruLsF9Uy5a9D7dfVxJtVxLsy4nQXxLubi5tVxB0ZcX0XxJ3Nxa2KwVri6XfpQ_LrUV-wvp5O_wA)

It might be your choice if you have:

- multiple Salesforce CRM Orgs and
- multiple MCE Business Units

This pattern leverages multiple CRM Integration Users per single CRM to get around two limitations of Marketing Cloud Connect:

1. One CRM Integration User share Object synchronisation configuration and filters across all integrated Business Units.
2. One CRM Integration User in Multi-Org Setup can integrate up to five Business Units before the integration performance and stability are impacted.

As you can see, both cases are per one CRM Integration User. And while you are limited to only one Marketing Cloud Connect in a single Salesforce CRM, you can have multiple Integration Users connecting to the target MCE Account. It allows you to go around both those issues. Unfortunately freshly introduced free CRM integration users [cannot be used for this purpose](https://help.salesforce.com/s/articleView?id=000395036\&type=1).

> **Note: You Should Know**
>
> The workaround for up to five BUs limitation is straightforward - you create multiple integration users and connect each of them to up to five Business Units.
>
> The same is true for different Object configurations - for each Integration User you can choose other Objects and fields to synchronise.
>
> The workaround for unique filters adds a bit of complexity. While the filter setup can also be set per integration user just as the Object sync configuration, the filtering options are limited - with the most useful field-based filter available only on booleans.
>
> You can make the most of it by creating checkbox flags for your filters, for example, `IsGermanContact`, `IsUnitedStatesContact` and `IsPolishContact` fields that match the country (or brand, or contact type) assignment of a Contact record.
>
> Keep in mind that those checkboxes cannot be calculated using a formula. You will need to fill them in using the default value, Apex Trigger or Flow (generally any means that triggers record update).
>
> Additionally, you can leverage Integration User permissions for scope limitation so that you can layer different filters. For example - limit permissions to only one RecordType and use boolean to flag records within that RecordType that have consent.

## Marketing Cloud Connect Best Practices

### Plan before you do

Abraham Lincoln once said "give me six hours to chop down a tree, and I will spend the first four sharpening the axe". While this is an excellent maxim for most MCE work, it is especially true for Marketing Cloud Connect configuration. In the best case, the wrong decision can add you hours of work. In worst - it locks you with a suboptimal setup you can change only by purchasing a fresh MCE Account. Plan, read up, check and recheck before you commit to the work.

### Document what you do

Marketing Cloud Connect integration is complex, and - especially with Multi-Org - many configurations, usernames and passwords are involved. Document all of that. It will save you hours or days in the future.

### Use dedicated emails

When implementing Marketing Cloud Connect, you will need to create (sometimes a lot of) Integration Users. Don't use individual email addresses. Always make a dedicated group email inbox that will be used for those integration users. Employees come and go, and the last thing you want is to rebuild the whole integration from scratch on production because you cannot access the inbox of an employee that left a year ago.

### Manage the data

Marketing Cloud Connect lets you move the data between the clouds. A lot of data. It can impact the performance of your platform and even create compliance risks. Always try to minimise the amount and visibility of the data to what is truly necessary.

1. Don't synchronise all Objects - pick only those truly needed.
2. Even if you have to synchronise useless prerequisite Objects, use synchronisation filters to stop the data from flowing. This is especially true for Leads and User Objects that are required but, in many cases, not needed. The easiest way to do so is to add on those Objects a `IsSynced` checkbox that defaults to false and use it as a synchronisation filter.
3. Don't synchronise all fields - pick only those truly needed.
4. If you go Multi-Org, consider using different filters per Business Unit as suggested in [Filtered Multi-Org Setup](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/mcc-integration-patterns/#filtered-multi-org-setup).
5. If you go Multi-Org, make the Parent Business Unit an administrative BU, not a production one. Parent will have visibility over data from all the integrations, which can lead to compliance issues in many setups.
6. If you go Multi-Org, be wary of duplicates - if you have the same Contact in two CRMs, those will have different Salesforce IDs and, therefore, will be created as two separate Contacts in MCE (and eat up your licence contact count limit appropriately).

### Don't use Synchronized Data Extensions directly

Synchronised Data Extensions are fantastic - they get updated every 15 minutes with fresh data from Salesforce CRM. However, I wouldn't recommend using them directly as Journey Entries or segmentation/decisioning logic. If there is an issue with the Marketing Cloud Connect (be it a rare backend one or a more frequent user error), the Synchronized Data Extensions will disappear along with all the data. It will also break dependent Journeys.

Moreover, if you use a Multi-Org setup, Synchronised Data Extensions from subsequent integrations get a numeric suffix in their name. When the integration breaks, their name might change to a different suffix, breaking all your SQL queries.

I recommend creating Master Data Extensions that will capture all the needed data points from Synchronized Data Extensions and keep them updated with Automation Studio [Query Activities](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-basics/). Then, use those Master Data Extensions for all your Journey, segmentation and decisioning needs instead of directly pulling from Synchronized DEs.

This approach will provide two security layers:

1. Master Data Extensions will not disappear even when there is an issue with Marketing Cloud Connect, meaning that the dependent assets will not break.
2. Master Data Extensions will keep the last synchronised version of data during the MCC crash, letting segmentation and decisioning work correctly on slightly older data while you fix the sync.

Of course, there is one downside to this approach. As you need to use Automation Studio to copy Synchronised Data Extensions data to your Master Data Extensions, it will add 60 minutes (minimum Automation Studio schedule) to the 15-minute (minimum Marketing Cloud Connect schedule) delay in the real-timeness. Still, this is a small price for security and peace of mind.
