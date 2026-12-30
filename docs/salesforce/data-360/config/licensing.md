# Data 360 Licensing

> Pay per row or pay per person? Compare Data 360 Flex Credits vs Profiles, and find the break-even that tells you which one fits your org.

Source: https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-30  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Data 360 Licensing Models

**Data 360 (formerly Data Cloud) licensing has up to three layers: a base licence, credits for data processed, and an optional price per profile.**

![The three layers of Data 360 licensing, top to bottom. First, the base licence that switches Data 360 on: Salesforce Foundations (free) or Data 360 (paid). Second, the credits you pay for data processed: Flex Credits or Data Services credits, drawn dashed in amber as legacy. Third, the pricing add-on you pay per profile for batch processing, drawn dashed in blue as optional: Data 360 Profiles or Data 360 Enterprise Profiles.](https://mateuszdabrowski.pl/img/article/article-image-d360-licensing-layers-light.webp)

Diagram: the three layers of Data 360 licensing, from the base licence down to the optional add-on. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zVdbb9owGP0rnvcSJhM5FxKah0krLXtharVO6sNURW7iQNQsRHYopRP_fd-XW1npZb2A9gDEuTjnnO8cf-Y3vaaBxaiAH2qZtm9yyujnGqEgjsfJJI1krkGegJQzCR8lJcnECooEtyJqoaJZWoKcCyXhVKPmN5S8pfIVXzqiwc_61VdyFc4LFElkzSRxYk7kVOYxjAu8-4YGLmd0RQPHBqS3NLBdDicEXtRLUUYzPErg2RwtwOh3OPxoHfnO6ABG50DMHDCqSzW_kkdCz4RSYNWAOsRG7hk-_gPGJy2S9XrN7gBmciqi1RPwrOEr8H3h3pg7L8I3qYHcocuwJJFsoLUZ2NJtyGEWjeeWOBgyCogsl9doOVYqX4jsLL2FQpVqAXU6hhLRLEzmi4ppFhYijelFw-qwJaSml8KwLI8Ry7bwy2eEm3zQa1n6rn_gjxuWD3H0iAtXTbhqMziAn03GlkkOhQab1UQDopcp6Ck16WwJ-WLI1bErrrbH6BjZMfoJp-foY4R6LZTR75eQwn6hICpq1dtUsqO6vVww-uEvrVt1_fqNVlX2Vl5n4FXyDrzGC7zzQqUaMB1WRIcPKQTPnOBdkK2kSWanxZmAxpDMYdUhY8RarS2aGAnkEPXeYo1cz5UoGmQ0EllkLEmf2G6viufNBFbIEcwFnIGLzLK00KmuPbDeFKeq_ku0cT2-V3E6OxgIdbdyRErGaamfS509sF8XuyhMMnkDE0ZhrPefOdsko5phQAqxImC5qo-Qpu_L-D0C15F8zFN3Kt_Lm8PdvVhqDPhaJXbrJyzzS4Row_VGJbY60EaLetg0zybwTKprWAs0aUATo26euwjklst-LUoZb3pMxHHVHZ6MqWu7r4upCCEQCUwoQtzW7j2njklOFezZ8ykBov15Tox2K9Wrk1tIhaFN4B9FleJL3Iu0McZ97jvkuFPhMfu2RbiXYtf33uLdrd3d272L3eO0Vmu3ea_98u-KtXH_PyU7zkupwBiwS9utehfr9R8)

The first one switches Data 360 on, and it needs a Salesforce org on [Enterprise Edition or higher](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm\&type=5). Help calls that licence Data Cloud Provisioning, and the pricing calculator lists it as a USD 0 SKU. Many orgs already have it through Salesforce Foundations, which [comes with Data 360](https://help.salesforce.com/s/articleView?id=xcloud.base_features.htm\&type=5).

However, one full identity resolution run over 3.3 million source profiles already uses up all 250,000 Flex Credits of the free allocation. It's fine for a proof of concept or an Agentforce pilot, but for a real implementation, you buy Data 360 on its own or with a product that runs on it, like Marketing Cloud Next, Agentforce 360 or Tableau Next.

In the second layer, everything you do in Data 360, from ingestion to segment publishes, burns credits from one of two consumption cards in Digital Wallet. Flex Credits is the newer card, and the only one Salesforce still publishes a price for. Data Services is the older card (the one you have if you bought credits before 24 February 2026), and it has [its own section below](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-flex-credits-vs-data-services-credits).

The third layer, the Data 360 Profiles or Enterprise Profiles add-on, is optional. It replaces the credits for identity resolution, batch transforms and insights, segments and batch activations with a price per profile, and with [count limits](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits) on segments, insights and transforms. It also comes with a small pool of Flex Credits for everything else.

| Layer          | What You Buy                 | What You Get                                                                                                                     | List Price                                                         |
| -------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Base licence   | Salesforce Foundations       | The free Data Cloud Provisioning licence, with 250,000 Flex Credits and 1 TB of storage. Products built on Data 360 bring it too | Free                                                               |
| Base licence   | Data 360                     | The paid SKU from the pricing calculator, with the same functionality, 10 million Flex Credits and 5 TB of storage               | USD 60,000 a year                                                  |
| Credits        | Flex Credits                 | Shared pool of credits                                                                                                           | USD 500 per 100,000 credits                                        |
| Credits        | Data Services credits        | Legacy Data 360-only credits                                                                                                     | No longer published                                                |
| Pricing add-on | Data 360 Profiles            | A price per billable profile, with count limits                                                                                  | USD 240 per 1,000 profiles a year, with 1 Flex Credit per profile  |
| Pricing add-on | Data 360 Enterprise Profiles | A price per billable profile, with higher count limits                                                                           | USD 420 per 1,000 profiles a year, with 2 Flex Credits per profile |

The prices come from Salesforce's [Data 360 pricing page](https://www.salesforce.com/data/pricing/) and its [pricing calculator](https://www.salesforce.com/data/pricing/calculator/). A paid Data 360 SKU (also called Starter) costs USD 60,000 a year and already includes 10 million Flex Credits (worth USD 50,000).

While the two Profiles add-ons are the only ones that change how your processing bills, there are many other [add-on licences](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm\&type=5) that you can use to extend your Data 360 capabilities.

| Add-On                                  | What It Adds                                                      |
| --------------------------------------- | ----------------------------------------------------------------- |
| Ad Audiences                            | Segment activation to ad platforms such as Meta                   |
| Data Spaces                             | One more data space per licence                                   |
| Data Masking                            | Dynamic masking and AI-assisted tagging for structured data       |
| Sub-Second Real-Time Profile & Entities | Real-time data graphs, identity resolution, insights and segments |
| Data Cloud One Additional Connection    | One more companion connection                                     |
| Platform Encryption for Data Cloud      | Encryption with customer-managed root keys                        |
| Private Connect for Data Cloud          | Private connectivity to external services                         |
| Storage Beyond Allocation               | Storage above your allocation                                     |

The pricing page gives no price for any of them. According to it, Enterprise Profiles includes Data Masking and Ad Audiences - but [check that both are provisioned](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits) before you count on them.

You may still meet an older licence, Customer Data Platform. I leave it out here - Salesforce no longer sells or renews it, and it has its own billing rules (Help calls them "profile-based pricing" too, but they have nothing to do with the Profiles add-on). To see which licence your org has, [check the License column](https://help.salesforce.com/s/articleView?id=002330973\&type=1) of the Data 360 Architect permission set in Setup.

Let's dive into the details, starting with how Flex Credits bill.

> **Note: You Should Know**
>
> All prices in this article are list prices, and your Account Executive can discount each of them. Redo every calculation below with the rates from your Order Form (especially the [Profiles break-even](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-break-even-calculations)).
>
> Everything in this article reflects the public sources as of 27 November 2026 (the pricing page and calculator, the [Data Services rate card](https://www.salesforce.com/data/rates/multipliers/) and Help in the Winter '27 release), and the [Flex Credits rate card](https://www.salesforce.com/agentforce/rates/) updated on 15 December 2026. Salesforce changes Data 360 pricing often - check those dates before you quote a number to a client.

### How Flex Credits Bill

**Every usage type has its own price in credits, and that price drops as your monthly volume grows.**

Flex Credits bill by a formula: [units of a usage type](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#what-bills-in-data-360) times its multiplier from the rate card. The card groups everything Data 360 processes into 11 [usage types](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5), and you will meet seven of them most often.

| Usage Type         | What It Covers                                                    | Base    | Tier 2  | Tier 3  | Tier 4 |
| ------------------ | ----------------------------------------------------------------- | ------- | ------- | ------- | ------ |
| Prep               | Batch transforms, batch calculated insights, data graph refreshes | 40      | 32      | 16      | 8      |
| Unification        | Identity resolution                                               | 75,000  | 60,000  | 30,000  | 15,000 |
| Segmentation       | Segment publishes                                                 | 50      | 40      | 20      | 10     |
| Activation         | Batch activations                                                 | 60      | 48      | 24      | 12     |
| Queries            | Queries, segment previews, send-time reads                        | 3       | 2.4     | 1.2     | 0.6    |
| Streaming Pipeline | Streaming ingestion, transforms, insights and data actions        | 3,500   | 2,800   | 1,400   | 700    |
| Real-Time Pipeline | Events and API calls on a real-time data graph                    | 250,000 | 200,000 | 100,000 | 50,000 |

*Credits per million rows (per million events and API calls for the Real-Time Pipeline). A usage type starts each calendar month at Base and moves to Tier 2 after 300,000 credits, Tier 3 after 1.5 million and Tier 4 after 12.5 million. Rate card updated on 15 December 2026.*

The choice of pipeline has the biggest impact on your costs. Take a million new customer records from loading to activation (ingestion, a transform, an insight, a segment and an activation). At list prices, that costs about USD 1 in batch and USD 70 streamed, and on a real-time data graph it is an eye-watering USD 1,250 before a single API call.

Identity resolution adds USD 375 on top of each. You pay that once per profile and then only when the profile changes. The rest repeats for every row you send through.

Pick your poison (and pay for it).

The rate card adds a few rules of its own:

- **Monthly volume tiers.** Each usage type moves down the tiers on its own counter, so heavy segmentation doesn't make your queries cheaper. The counters reset on the first day of each month, and sandboxes have no tiers (they bill a flat 80% of Base).
- **Free batch ingestion and live zero-copy federation.** Flex has no line for batch ingestion, from Salesforce orgs and from external sources, and none for [zero-copy federation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm\&type=5). Streaming ingestion bills, and so do the transforms and queries that read federated data. For [the refresh of an accelerated cache](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#zero-copy-federation), even Salesforce doesn't know whether it is free or billed, so I treat it as billed until proven otherwise (as Prep, at 40 credits per million rows). Sharing data out bills too, at 60 credits per million rows.
- **One Real-Time Pipeline line.** Every profile event, engagement event and API call in the real-time layer bills at 250,000 credits per million once a real-time data graph uses it. That's what drives the cost of Salesforce Personalization on web and mobile - every decision [reads the real-time profile](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_real_time_profile_data_graphs.htm\&type=5), and that read costs more than the decision itself. Each real-time data graph counts its events on its own. An event that feeds two graphs bills twice.
- **One pool with other products.** Flex Credits also pay for Agentforce actions, Personalization decisioning and [Slackbot actions](https://help.salesforce.com/s/articleView?id=slack.slack_billable_usage_types.htm\&type=5) (once your Slack plan's included allowance runs out). An agent rollout and your data processing draw on the same credits.

A segment or query in a data space bills [every record of its source object](https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_aware_features.htm\&type=5), not only the part that data space shows. A calculated insight works the other way. It bills only the records its data space filter lets through.

> **Note: You Should Know**
>
> Salesforce is working on billing that takes the data space filter into account. A segment would then count only its own data space's records. Until that ships, size every segment on the whole source object.

---

## Data 360 Flex Credits vs Profiles

**The better choice depends on how many rows you process for each customer.**

The comparison is not strictly either-or - an org with Profiles still uses Flex Credits, just not for every step. The add-on takes the batch processing (identity resolution, transforms, insights, segments and activations) off your credits, and everything else keeps billing Flex:

![Data 360 processing in three lanes and a shared row. In the batch lane, batch ingestion is free on both models, and batch data transforms, identity resolution, batch calculated insights, segments and batch activation are free with Profiles. Everything in the streaming and real-time lanes, from ingestion to activation and profile API calls, and everything in the read and share row, from queries and previews to zero-copy sharing out and unstructured data, is billed on both.](https://mateuszdabrowski.pl/img/article/article-image-d360-licensing-pipeline-light.webp)

Diagram: what each stage of Data 360 costs on Flex alone and with the Profiles add-on, as of 27 November 2026. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.xVltj6M2EP4rlPbDbksiIORl8-Gk271uddKe7mVbndTqhEhwEnQs5GyS7G6V_34ztkkgL4Q4AvIhNuCXeZ4Zz4zt__WlPrQM3YNCt9p2v23qhv5GSOhpnZ6pPQRjEjGgZ6jdh-RZWzJR_qF9ovEErRZ6oPAeHc-CBFhdUAKvJKkfkPkU0V84950-_E9IEJKpO6GEyAH8SfuBTEnkw_McWz7rQ8c09Bd92LFB2Fd9aDsmvPDwI1t5yXiGtQn0_dU0B7dODzGF-O5v1BwMrcWRNoqTmb5er43trGDLk4JZO3bZaa13_c7dzf60qyCZbQnamdwL_ILJe2bJyZcevWq1IiC4NZpewwhfUKK-07_p38PTV9BsVq7bIAyJf4CQER_UyC2oPQ0MTBiL4bsVijQwdJCjy9-CjCbqO1p44WPwCupO6AK0_ScoWh-5uLIMKBPKi0AU44AXjIiPsGygDF3e3JWNQ15xZR_-EZ9415BX3HSEUNRcMdI3yddtShWdjrwry-oZmmVb-Nc3NLNtdg-zBkATGn8n7zw28ygF_zbUe5oDX9vw1TagAkWOW0khtx3Ol90z9Hto5hj679jdxIW11VoCbqE1p7B26ct1VheSrn3vZei_ZHSVaqcvZrO4saTqsQaOUE9PWpC5sSDOCKAYcBADI7d4JBebJ2lBH7HPjJKJdBp51BoIDJELHd4BxIjzK_XmUjJ97IXjq5XW0mznmjuJ5wdw13fxAiLEELCQMAzmLGDChtZSvnv-y9HEDeRMlmzbvIQludYlS5unciyhS9YS6kVsAgGFVcBVzogU2OmYgwbYee9DchAkLxolLA4XFdlRlhvuPs7l5qbXmOUgVEhAEvDdAQTi6Syp2nqESz2TImfgNEDRI-GZcNWMiPB0JiPdvt2Y0WTS0CqZgThJvKdcyNpJH9JUSjV_YDIgMuHxmVi-bJMw8O8uSxMGrLgsTRGw4rJmUoLHDDUXpwXsRFqQ1cOG-e6lucHBfPL4UkxlqDQjyHJSmAMUUaKeCKhSUlPkZ8XRrYgT9RCnbiY1RDN2wncXUaLuwFUpqcltw3RhEjyRo1473YOqem3qkiUMR11_yguej1JhnFTmF9T15sJNY2tXtg15xaXpng8rLk0dOlZcutnz8ZorBqrdwX8BEluSxYsdvCTsmJVmFLZRUade976Bq5Fl5RmXNAYFOupy7Vs6-M5uCqhnFVNSuKkroER9Y6dKSVDzpo4Wh70ibmqKehlu6oh69MQeroAR9X2cKiOsjj1cGm0UGKkrDZDHxdrbT-9x0x9WnBhBmCP-qWPf3k0W-8AUGYDlnMwAfuAuDaeAchFBbG0kQPuaF_laKsfFUfpHUSKZ8rlzCtB36llPnxeEBoRxwHNKlgFZ1WBA5xCSptV1MfIvoXFrHM9fuAFgeh0vkkopEYZ-BiWpi6mLkn9QwAW_ovN54lIpHTvXOZwVebnahiG-7xyfvWKqgkg395Xpbcg8ptgZi9YoTpL4KXeTKcfPtkriOTbhnEX4t89TuwuC6r_hxzdcXx-8aOYlICD2HKfvKeD0udLe4ivq-cECoA7yMLfXVCoo98Q_CDJoGuT29k1JlaVA8uGbBJm5VFRBuSf_QZRi_CZhbi9L1XDuIzgIVEzQHNDc8fAxnNkzoH2srJwTYk07oezRtyrSMo6INb1GM6f66kjLrFPWuPlmT8aOIc3sXPaBynOlE0DlDE3i3J75KeL0p2VwNhxDs6eZijjLhFHa9BLNndMqAi2zQmnjkTR7BK0MtVQwTeeoHeu39fon)

So which one should you pick? Profiles charges a fixed price per profile. Flex charges for the data you process, at a lower rate the more you process in a month.

The add-on pays off if you publish segments and refresh insights often for a modest customer base (within its [limits](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits)). Flex alone wins if the base gets large or if your data arrives already prepared in its sources. The [break-even below](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-break-even-calculations) puts numbers on both.

### Data 360 Profiles Billing and Limits

Salesforce sells Data 360 Profiles as a "predictable, flat-rate model". It is flat for the batch processing that builds your profiles. Streaming, real-time and every query still bill credits.

You have to choose between Flex alone, Profiles and Enterprise Profiles - [your whole org](https://help.salesforce.com/s/articleView?id=data.c360_a_d360_profile_billing_considerations.htm\&type=5) will be using the one you go with. You cannot use one type of billing for Marketing Cloud Next (MCN) processing, and another for Agentforce 360 or Tableau Next. So an informed choice needs you to be aware of all the Data 360 use cases planned for the contract period.

| Billing Item                                 | Flex           | Profiles                                        | Enterprise Profiles                             |
| -------------------------------------------- | -------------- | ----------------------------------------------- | ----------------------------------------------- |
| Batch identity resolution                    | 75,000 credits | **Free** billed as profiles                     | **Free** billed as profiles                     |
| Batch data transforms                        | 40 credits     | **Free** up to 25                               | **Free** up to 100                              |
| Batch calculated insights                    | 40 credits     | **Free** up to 25                               | **Free** up to 100                              |
| Segments (standard, waterfall and real-time) | 50 credits     | **Free** up to 100                              | **Free** up to 500                              |
| Batch activation                             | 60 credits     | **Free** soft cap of 20% of DLO records a month | **Free** soft cap of 20% of DLO records a month |
| Billable profiles                            | Not billed     | USD 240 per 1,000 a year                        | USD 420 per 1,000 a year                        |
| Included Flex Credits                        | None           | 1 per profile a year                            | 2 per profile a year                            |
| Data Masking, Ad Audiences                   | Add-ons        | Add-ons                                         | Listed as included                              |

*Everything that differs between the three models. Flex Credits per million rows at the Base tier of the rate card updated on 15 December 2026. List prices from the pricing page and limits from Help, as of 27 November 2026.*

Every Free above comes with a limit, and each limit can change what you planned to build.

Segments, calculated insights and batch transforms have [hard limits](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_d360_profiles.htm\&type=5). Once you reach one, you buy more from your Account Executive (segments in blocks of 10, insights and batch transforms in blocks of 2). Deactivated segments don't count.

Streaming insights aren't limited at all (they bill the Streaming Pipeline), and a real-time segment keeps billing the Real-Time Pipeline for the events it processes. The batch activation cap is the only soft limit, and Help doesn't say what happens above it.

For segments, Free covers the Segmentation line only. A segment also [runs queries](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm\&type=5) (the member count in the editor and every preview), and those bill with or without the add-on.

Identity resolution rulesets get no number in the Profiles limits table. That leaves the general Data 360 limit of [5 rulesets per primary DMO per data space](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm\&type=5), a hard one.

The limits cover the home org and its Data Cloud One companion orgs together - segments and calculated insights in companion orgs count toward the home org's limits. Each sandbox inherits the home org's limits, and its own segments, insights and batch transforms count toward that sandbox's limit. Both tiers include 10 companion connections, and every org in the cluster, sandboxes included, must hold the same type of Data 360 licence.

> **Note: You Should Know**
>
> The pricing page lists the Data Masking and Ad Audiences add-ons on the Enterprise Profiles card. But Help's [Data 360 Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm\&type=5) still lists Data Masking as a separate add-on from your Account Executive.
>
> Check your Order Form before you design masking into a solution. Then check the org too. I've seen an add-on confirmed on the contract and still not provisioned.

### Data 360 Billable Profiles

**Your billable profiles are your known unified profiles, 4% of the anonymous ones, and every Profile record no ruleset unifies.**

In a data space with an active ruleset, your [billable profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_d360_profiles_billable_profile_calcs.htm\&type=5) are the sum of three numbers:

1. Known unified profiles from all active rulesets.
2. 4% of anonymous unified profiles from all active rulesets.
3. Every record in a DLO that is mapped to a Profile DMO and that no ruleset unifies.

To see the third one, take an Individual ruleset that outputs 500,000 known and 1 million anonymous unified profiles. Next to it, 50,000 Accounts from your CRM sit in the Account DMO, with no ruleset of their own. That makes 500,000 + 40,000 (4% of 1 million) + 50,000 = 590,000 billable profiles for 500,000 known customers.

A data space with no active ruleset has only the third number. Every record in a DLO mapped to a Profile DMO counts there, anonymous ones included - so you are billed 100% for them instead of 4%. Only DLOs mapped to nothing but Account Contact, the Contact Point DMOs, Device or Party Identification stay out.

Every profile above your entitlement is charged at your overage rate from your Order Form.

Check any sizing against that formula before it turns into a quote that costs much more than it should. I've seen a quick estimate add anonymous profiles at full weight - that counts each of them 25 times over. In the example above, that mistake turns 590,000 profiles into 1.55 million.

> **Note: You Should Know**
>
> Don't look for the count in Digital Wallet - it doesn't show profile licence usage (yet?). Take the known and anonymous unified profiles from the Identity Resolution Summary of each active ruleset. That covers only the first two numbers.
>
> The third needs a record count of every DLO mapped to a Profile DMO outside your rulesets, and it's the one most likely to surprise you.

#### Rulesets and Billable Profiles

Every active ruleset adds its unified profiles to the count. An extra ruleset looks free on a Profiles licence (it burns no credits). It isn't.

Put a second ruleset over the same 500,000 customers and they count twice. A ruleset you run only by hand counts as well, and deleting it takes its profiles out of the count.

Delete a test ruleset as soon as you finish with it, and question every extra one.

#### Records Outside Your Rulesets

The third number, the records you map to a Profile DMO outside your rulesets, is the one that grows unnoticed. A staging or test source mapped to a Profile DMO counts in full. The same goes for any object you map to a Profile DMO but leave out of the ruleset. If your CRM data is in Data 360, check Account and Lead first.

A DLO counts with all its records, however few of them a data space shows. Data space filters don't lower the count.

A ruleset filter does - the records it keeps out of unification don't count at all. If a ruleset over 1 million contacts filters out 200,000 business accounts and unifies the rest into 700,000 known profiles, you are billed for 700,000.

A DLO stays out if you leave it unmapped or map it to a DMO of another category.

> **Note: You Should Know**
>
> You can change a DMO from Profile to Other only while no segment or activation uses it. Fixing a wrong category after go-live means deleting those segments and activations first. Decide the categories when you map.

#### Sandbox Profiles

The profile entitlement covers the [whole cluster](https://help.salesforce.com/s/articleView?id=data.c360_a_licenses_billing_limits.htm\&type=5) (every sandbox of your home org included), and each sandbox's profiles are added to production's count at 80%. But segments, insights and transforms work the other way - each sandbox counts its own against a copy of the home org's limits.

The two models bill a sandbox for different things:

- **With Profiles.** A sandbox adds 80% of the profiles it holds, however little it runs. Data 360 copies [no data into a sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm\&type=5), but a Full Copy sandbox brings your whole CRM, and its CRM streams ingest it once they run. With one such sandbox of the same size, the 590,000 profiles from the example become 1,062,000 (590,000 plus 80% of the sandbox's 590,000).
- **On Flex alone.** A [sandbox bills only the processing it runs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_billing_considerations.htm\&type=5), at 80% of the production rate. The same idle sandbox costs close to nothing. Its usage shows on production's card in Digital Wallet, where you can filter it by org.

Keep lower environments on Developer or Partial Copy sandboxes with a small, representative data set, and map Profile streams there only when a test needs them. If you need a loaded Full Copy sandbox anyway, size your entitlement for its profiles before the first stream runs.

### Included Flex Credits

Profiles add-ons come with Flex Credits for what they don't cover, like streaming, real-time and queries.

Standard Profiles comes with [1 Flex Credit per profile a year](https://www.salesforce.com/data/pricing/) and Enterprise Profiles with 2. You can (of course) buy more with the Flex Credits SKU. A million profiles bring a million Flex Credits a year (worth USD 5,000 at list).

At 3,500 credits per million rows, 1 million credits cover about 286 million streamed rows a year, or 24 million a month. For streaming, that goes a long way - as long as nothing else draws on them.

And on a real-time data graph? At 250,000 credits per million, the same credits cover about 4 million events and API calls in the real-time layer for the whole year. Send 5 million web events a month through a real-time data graph, and you burn over a million credits in that month alone, even after the tiers.

Queries draw on the same credits, and nothing in the add-on covers them. Segment previews, flow lookups, send-time reads and report views all bill 3 credits per million rows processed. That looks cheap, but a query can [process far more rows than it returns](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#rows-processed-not-rows-returned).

If one flow lookup on a large object costs 10 credits, a flow that runs it for 100,000 customers burns the whole million.

They are also ordinary Flex Credits - the same pool [pays for](https://www.salesforce.com/data/pricing/) Data 360 and Agentforce 360. Plan them for both, and [set up credit alerts on the Flex Credits card](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#credit-thresholds-for-specific-cards) on the first day of a Profiles contract.

### Data 360 Profiles Break-Even Calculations

**Profiles pays off if the covered batch processing would cost more on Flex than the profiles do. It's math time.**

#### Break-Even per Billable Profile

| Per Billable Profile   | Profiles                 | Enterprise Profiles      |
| ---------------------- | ------------------------ | ------------------------ |
| Price a year           | USD 0.24                 | USD 0.42                 |
| Included Flex Credits  | 1 credit worth USD 0.005 | 2 credits worth USD 0.01 |
| Left to earn back      | USD 0.235                | USD 0.41                 |
| **Break-even a year**  | **47 Flex Credits**      | **82 Flex Credits**      |
| **Break-even a month** | **3.9 Flex Credits**     | **6.8 Flex Credits**     |

*At list prices, with a Flex Credit at USD 0.005.*

The add-on pays off once the batch processing it stops metering would burn more than that per billable profile on Flex.

#### Break-Even at the Profiles Limits

Is your batch processing worth that much? The add-on's own limits give the range - its yearly price against what the processing it covers would cost on Flex, with every limit in use and with half of them.

| A Year at List Prices                                                                                               | 100,000 Profiles          | 1,000,000 Profiles          | 10,000,000 Profiles         |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------- | --------------------------- | --------------------------- |
| **Profiles**                                                                                                        | **USD 23,500**            | **USD 235,000**             | **USD 2,350,000**           |
| **Flex, every Profiles limit in use** 100 segments every 12 hours, 25 insights and 25 transforms daily              | USD 51,600 Profiles wins  | USD 305,000 Profiles wins   | USD 1,720,000 Flex wins     |
| **Flex, half the Profiles limits** 50 segments, 12 insights and 12 transforms, all daily                            | USD 15,800 Flex wins      | USD 123,000 Flex wins       | USD 734,000 Flex wins       |
| **Enterprise Profiles**                                                                                             | **USD 41,000**            | **USD 410,000**             | **USD 4,100,000**           |
| **Flex, every Enterprise Profiles limit in use** 500 segments every 12 hours, 100 insights and 100 transforms daily | USD 173,000 Profiles wins | USD 1,060,000 Profiles wins | USD 6,580,000 Profiles wins |
| **Flex, half the Enterprise Profiles limits** 250 segments, 50 insights and 50 transforms, all daily                | USD 67,100 Profiles wins  | USD 396,000 Flex wins       | USD 2,180,000 Flex wins     |

*At list prices, with the monthly Flex tiers applied and each add-on's price shown minus its included Flex Credits. Every segment publish reads 30 rows per profile, and every insight run 25.*

Standard Profiles wins with its limits in use, up to about a million profiles, and loses at half of them. Enterprise Profiles wins at every size with its limits in use, and on a small base even at half of them.

The profile price stays the same for every profile at list, but Flex gets cheaper per row when your monthly volume grows. That is why the gap narrows as the base grows, and why a large base favours Flex.

Those figures count the profiles and the engagement records each publish reads. A publish bills the profiles and every engagement record inside the [lookback window](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm\&type=5).

#### Break-Even for an Example Workload

The table above prices the limits at three sizes of base. This example takes one base, 100,000 billable profiles on standard Profiles, and changes one thing at a time, starting with where the Flex cost comes from (everything run daily, every segment publish reading 30 rows per profile).

| Billing Item              | What Runs                               | Flex Credits a Month | Flex a Year    |
| ------------------------- | --------------------------------------- | -------------------- | -------------- |
| Segments                  | 100, published daily                    | 420,000              | USD 25,200     |
| Batch calculated insights | 25, run daily over 25 rows per profile  | 75,000               | USD 4,500      |
| Batch transforms          | 25, run daily over 100,000 changed rows | 3,000                | USD 180        |
| Identity resolution       | 22,500 source profiles changed a month  | 1,700                | USD 100        |
| Batch activation          | 600,000 records a month                 | 36                   | USD 2          |
| **Total**                 |                                         | **500,000**          | **USD 30,000** |

*At list prices, with the monthly Flex tiers applied. Profiles for the same base costs USD 23,500 a year (its price minus the included Flex Credits).*

The second table changes only the segments (84% of that bill) - how often they are published, and how many rows each publish reads per profile.

| Segments Published | 10 Rows per Profile  | 30 Rows per Profile      | 100 Rows per Profile      |
| ------------------ | -------------------- | ------------------------ | ------------------------- |
| **Weekly**         | USD 6,070 Flex wins  | USD 8,640 Flex wins      | USD 17,600 Flex wins      |
| **Daily**          | USD 13,800 Flex wins | USD 30,000 Profiles wins | USD 80,400 Profiles wins  |
| **Every 12 hours** | USD 22,800 Flex wins | USD 51,600 Profiles wins | USD 124,000 Profiles wins |

*Flex a year for the whole workload at list prices, against USD 23,500 for Profiles. Rows per profile are what one publish reads for each profile: the profile itself and its engagement records in the lookback window. Insights, transforms, identity resolution and activation stay as in the first table.*

Daily publishing pays for Profiles once a publish reads about 20 rows per profile, and [the lookback window](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#segment-publishes) decides that number. Weekly publishing never does here.

Identity resolution rarely pays for the add-on on its own. After the first run, a ruleset counts only [new or modified source profiles](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#source-profiles), at 0.075 credits each on the Base tier. The break-even of 3.9 credits a month is 52 of them per customer. With one source record per customer, that record would have to change almost twice a day.

But a customer who arrives from five systems is five source profiles, and each one counts again whenever it changes. If all five change twice a week, identity resolution alone comes to about 3.3 credits per customer a month - close to the break-even. Profiles counts that customer once (as one unified profile), as long as your ruleset unifies the five. So many sources for a small pool of customers move the answer towards Profiles.

Even a full rerun after a ruleset change costs little on Flex. For a million customers with three source profiles each, it takes 225,000 credits, about USD 1,125 - under 0.5% of a year of Profiles for the same customers.

#### Data 360 Pricing Calculators

Your workload will differ - run your own numbers. Salesforce's [pricing calculator](https://www.salesforce.com/data/pricing/calculator/) prices use cases as Flex only or as Profiles and Flex. For a line-by-line estimate, check the excellent Data 360 Credit Calculator created by [Szymon Lewandowski](https://szymonlewandowski.pl). It is in beta, uses the rates as of September 2026, and compares Flex Credits with Profiles + Flex for every activity.

[Salesforce Pricing Calculator](https://www.salesforce.com/data/pricing/calculator/) | [Szymon's Credit Calculator](https://szymonlewandowski.pl/tools/data-cloud-credit-calculator)

### Flex Credits Ideal Client

Flex alone fits if your base is large or your data arrives prepared. With a large base, the price per profile adds up fast and Flex gets cheaper per row. And if your sources already deliver clean, joined data, the batch processing Profiles would cover stays small.

It also fits every org whose Data 360 usage is mostly something the add-on doesn't cover (streaming and real-time, queries, zero-copy, or unstructured data for Agentforce 360). Profiles would bill you per profile and change none of that.

The more profiles you have in your sandboxes, the better value you might get from Flex. A full CI/CD pipeline means several sandboxes, and each one [adds 80% of the profiles it holds](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles) to a Profiles bill. A single Full Copy sandbox brings your whole CRM and can add up to 80% of your production profiles on its own. On Flex, a sandbox bills only the processing it runs.

### Profiles Ideal Client

Profiles fits a smaller base whose segments, insights and activations run often. Salesforce's pricing FAQ names the same profile-based use cases, "personalized marketing journeys or proactive service efforts using a unified profile". Think of a marketing team that publishes dozens of engagement-based segments every day and refreshes its calculated insights as often.

It also fits a small pool of customers fed by many sources. Flex bills identity resolution [per source record](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#break-even-for-an-example-workload), and Profiles counts the unified customer once.

A fixed price per profile also buys some predictability - that part of your budget follows your billable profile count (something finance can forecast). Rows processed are much harder to predict, especially in the first year. And some of them stay on your bill. In Marketing Cloud Next, every flow lookup on a DMO and every send-time read is a [query that Profiles doesn't cover](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-licensing-for-marketing-cloud-next).

Go for Enterprise Profiles if the standard limits get tight. For 75% more per profile, you get 5 times the segments, 4 times the calculated insights and batch transforms, and twice the included Flex Credits. The pricing page also lists the Data Masking and Ad Audiences add-ons.

If you need only a few more segments or insights, blocks of them on the standard tier may cost less - ask your Account Executive for both quotes.

---

## Data 360 Flex Credits vs Data Services Credits

**Data Services uses a different rate card, with different usage types. The same workload can cost more or less after a move to Flex, depending on which parts of the platform you use the most.**

Both cards follow the same formula and differ in their usage types. The Data Services card bills over 20 of them, one per feature, like Batch Data Pipeline, Batch Profile Unification or Streaming Calculated Insights. The Flex Credits card groups the same processing into 11 usage types, and most of them cover several of the old lines at one rate.

### Who Gets Which Credit Card

If you bought credits before 24 February 2026, your org consumes [Data Services credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm\&type=5). Orgs buying or renewing after that date can have either card - your Order Form or Digital Wallet tells you which.

There is no forced migration (but Salesforce will gladly move you towards Flex). A Data Services customer can stay on that card at renewal (for now). Moving to Flex Credits or to the Profiles add-on means [swapping all existing Data Services credits](https://www.salesforce.com/data/pricing/).

An older contract can show both cards in Digital Wallet. For example, its Data Services card pays for all Data 360 usage (Marketing Cloud Next included), and its newer Flex Credits card pays for Agentforce 360.

With both cards on one contract, [Data Services credits are consumed first](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm\&type=5) for Data 360 usage. Once they run out, you pay Data Services overage. Flex Credits take over only if your contract has a SKU linking the two cards.

To see which card pays for your data, open View Consumption Details on each card and look for the Data 360 usage types.

### Flex vs Data Services Rate Cards

Data Services has none of the [Flex rules above](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#how-flex-credits-bill): no monthly tiers and no shared pool. It also bills what Flex leaves free - 2,000 credits per million rows for batch ingestion from external sources, and 70 for live zero-copy federation. Accelerated zero-copy is the expensive kind - its cache refresh [bills as batch ingestion](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm\&type=5), at 2,000 instead of 70.

Streaming ingestion, transforms, insights and data actions each have their own rate. Ingestion from Salesforce orgs is free on both cards.

| Processing                            | Data Services | Flex Credits (Base)               | Change on Flex |
| ------------------------------------- | ------------- | --------------------------------- | -------------- |
| Batch ingestion from external sources | 2,000         | Not metered                       | Free           |
| Live zero-copy federation             | 70            | Not metered                       | Free           |
| Streaming ingestion                   | 5,000         | 3,500                             | 0.7x           |
| Batch data transforms                 | 400           | 40                                | 0.1x           |
| Data graph full refresh               | 400           | 40                                | 0.1x           |
| Identity resolution                   | 100,000       | 75,000                            | 0.75x          |
| Batch calculated insights             | 15            | 40                                | 2.7x           |
| Segmentation                          | 20            | 50                                | 2.5x           |
| Batch activation                      | 10            | 60                                | 6x             |
| Streaming calculated insights         | 800           | 3,500                             | 4.4x           |
| Streaming data actions                | 800           | 3,500, or 7,000 with a data graph | 4.4x to 8.8x   |
| Queries                               | 2             | 3                                 | 1.5x           |
| Real-time events and API calls        | 70,000        | 250,000                           | 3.6x           |

*The same processing on both cards, in credits per million rows.*

A Flex Credit costs USD 0.005 at list, but Salesforce no longer publishes a list price for a Data Services credit. So these ratios compare credits only, and only your contracts can tell you what the move costs in money.

If you plan to move SQL-heavy segmentation from Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) into Data 360, it lands on segmentation and batch activation, at 2.5 and 6 times the credits.

Queries look cheap at 3 credits, but they add up in [places nobody plans for](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#queries-nobody-wrote). Every page load of a record with a Related List Enrichment bills them. Every Data 360 report view and every send-time read in Marketing Cloud Next does too ([read more about it below](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-licensing-for-marketing-cloud-next)).

So should you switch or should you stay?

- **Switch** if ingestion from outside Salesforce, transforms, data graphs or identity resolution dominate your consumption, or if you want one pool with Agentforce 360. If you do, the swap replaces your whole Data Services pool. On a multi-year contract sized on Data Services rates, that means re-sizing all of it.
- **Stay** if your data comes from Salesforce clouds and your usage is mostly segments and activations.

Price a renewal onto Flex from the split by usage type in Digital Wallet's View Consumption Details, never from the monthly total.

---

## Data 360 Licensing for Marketing Cloud Next

**Marketing Cloud Next keeps almost no data of its own, so its data graphs, flow lookups and send-time personalisation all bill Data 360. Most of that lands on lines the Profiles add-on doesn't cover.**

### Flex Credits or Profiles for Marketing Cloud Next

In the [example workload](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#break-even-for-an-example-workload), segments are 84% of the bill that Profiles replaces. Your segments decide it.

- **Flex alone** if your team runs a few dozen segments, publishes them weekly, or works on a large base.
- **Profiles** if you publish a lot or your segments read long lookbacks. On 100,000 profiles, it pays off from about 70 segment publishes a day at 30 rows per profile, or about 20 at 100 rows. A million profiles take about twice as many.
- **Either way**, budget Flex Credits for sends, flows and anything real-time. Profiles covers none of that.

### What Marketing Cloud Next Bills in Data 360

| Marketing Cloud Next Feature                              | Billed As                     | Data Services | Flex                                                  | Profiles                                                                                                                                                        |
| --------------------------------------------------------- | ----------------------------- | ------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer and consent data from Salesforce orgs            | Ingestion                     | Free          | Free                                                  | Free                                                                                                                                                            |
| Customer and consent data from external sources, in batch | Batch ingestion               | 2,000         | Free                                                  | Free                                                                                                                                                            |
| Web, app and Ingestion API events, streamed               | Streaming ingestion           | 5,000         | 3,500                                                 | 3,500                                                                                                                                                           |
| Identity resolution                                       | Identity resolution           | 100,000       | 75,000                                                | **Free**, but every ruleset adds [billable profiles](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles)         |
| Calculated insights                                       | Batch calculated insights     | 15            | 40                                                    | **Free**, within the [insight limit](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits)               |
| Streaming insights                                        | Streaming calculated insights | 800           | 3,500                                                 | 3,500                                                                                                                                                           |
| Segments                                                  | Segmentation                  | 20            | 50                                                    | **Free**, within the [segment limit](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits)               |
| Segment member counts and previews                        | Queries                       | 2             | 3                                                     | 3                                                                                                                                                               |
| Data graph full refresh                                   | Transforms                    | 400           | 40                                                    | **Free**, not counted toward the [transform limit](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits) |
| Data graph read at send time or in a decision split       | Queries                       | 2             | 3                                                     | 3                                                                                                                                                               |
| Get Records on a DMO in a flow                            | Queries                       | 2             | 3                                                     | 3                                                                                                                                                               |
| Re-entry check of a flow set to After Completion or Never | Queries                       | 2             | 3                                                     | 3                                                                                                                                                               |
| Contact points of a segment-triggered flow                | Queries                       | 2             | 3                                                     | 3                                                                                                                                                               |
| Wait Until Event                                          | Streaming data actions        | 800           | 3,500                                                 | 3,500                                                                                                                                                           |
| Real-time data graph events and lookups                   | Real-time layer               | 70,000        | 250,000                                               | 250,000                                                                                                                                                         |
| Tableau Next dashboards                                   | Queries                       | 2             | Free for users with an unmetered Tableau Next licence | Free for users with an unmetered Tableau Next licence                                                                                                           |

*Credits per million rows, events or calls, with Flex at the Base tier.*

### Ingestion, Identity Resolution and Data Graphs

Customer and consent data both have to be ingested and unified before a segment or a send can use them. Ingestion from Salesforce orgs is [free](https://help.salesforce.com/s/articleView?id=005132106\&type=1), and that [covers consent](https://help.salesforce.com/s/articleView?id=005389887\&type=1) kept in your CRM. The cost comes from external sources, streamed events and identity resolution.

A data graph creates a transform in the background, and [what it bills](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_processing_costs.htm\&type=5) depends on [its schedule](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#building-a-data-graph). If you refresh it every 4 hours, daily, weekly or monthly, every run is a full refresh, at 40 credits per million rows on Flex (Prep) against 400 on Data Services. For a graph over 10 million rows, a daily refresh costs 400 credits a day on Flex and 4,000 on Data Services. Every 4 hours, it costs six times that.

A 30-minute or hourly graph bills one full refresh a day, and its changes on top (partly at the streaming rate).

With Profiles, the full refresh is free like any batch transform, but the graph doesn't count as one toward your batch transform limit. The streaming part still bills.

### Sends, Flows and Reports

The read side costs the same on Flex with or without Profiles. Send-time personalisation reads the data graph, flows read DMOs with Get Records, and a real-time data graph bills every event it includes. The add-on covers none of that.

Each usage type has [its own monthly counter](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#how-flex-credits-bill), and your queries reach the same tier with or without Profiles - the tiers don't change it either. Data Services bills the same reads at fewer credits per row (2 against 3 for queries, 800 against 3,500 for Wait Until Event), but its credits have their own price.

A flow lookup bills the rows Data 360 reads to find a record, not the record it returns. On a large object, that is over ten credits a run.

Flows also query with no lookup on the canvas. Salesforce's [own credit tips](https://help.salesforce.com/s/articleView?id=004633782\&type=1) name two cases:

- The re-entry check of a flow set to After Completion or Never.
- Contact point selection in a segment-triggered flow.

On both a Flex and a Profiles contract, size the Flex Credits against your send and flow volume, not your profile count.

Tableau Next queries started by a user with an unmetered licence consume no credits [on the Flex Credits card](https://help.salesforce.com/s/articleView?id=analytics.tua_about_unmetered_usage.htm\&type=5). On Data Services, the same dashboard views bill Data Queries. Reporting gives Flex one more win.

The sends themselves bill message credits on their own cards, whichever Data 360 model you have.

### Business Units

Business Units add their own cost - each one is a data space with its own rulesets, segments and insights. A customer who lives in two of them is unified twice - you pay for both runs on Flex, and for two billable profiles with Profiles.

[Marketing Cloud Next Business Units](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#licensing--consumption-costs)

---

## Sum Up

1. Check your Order Form or Digital Wallet to see which credit card you are on [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#who-gets-which-credit-card)
2. Price a move from Data Services by usage type, never from the monthly total [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#flex-vs-data-services-rate-cards)
3. Process in batch where you can - streaming costs about 70 times more [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#how-flex-credits-bill)
4. Profiles stops only the batch meters (streaming, real-time and queries keep billing) [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits)
5. Pick Profiles only above 47 Flex Credits of yearly batch processing per profile (at list prices) [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-break-even-calculations)
6. Choose Profiles for a smaller base with daily publishes, Flex alone for a large one [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#flex-credits-ideal-client)
7. Check your plan against the Profiles limits (100 segments, 25 insights, 25 batch transforms) [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits)
8. Count your billable profiles yourself - every active ruleset adds its unified profiles [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles)
9. Decide what you map and to which DMO category, as both decisions impact your billable profiles [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles)
10. With Profiles, keep production-size data out of sandboxes - each one adds 80% of its profiles [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles)
11. Size Flex Credits for Marketing Cloud Next by your send and flow volume [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-licensing-for-marketing-cloud-next)
12. Set up alerts on your Flex Credits before a real-time data graph burns them [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#included-flex-credits)
