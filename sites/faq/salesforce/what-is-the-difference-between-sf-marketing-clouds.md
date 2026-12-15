# What is the difference between SF Marketing Clouds?

> The past, the present and the future of Marketing Automation platforms from Salesforce. Learn about positioning, strengths, weaknesses and what's Next for Marketing Cloud products.

Source: https://mateuszdabrowski.pl/sites/faq/salesforce/what-is-the-difference-between-sf-marketing-clouds/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-15  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## What is SFMC?

SFMC means Salesforce Marketing Cloud. But Salesforce sells three marketing automation platforms with Marketing Cloud in the name (Engagement, Account Engagement and the new Marketing Cloud).

SFMC originally meant the biggest of them, Marketing Cloud Engagement (formerly Salesforce Marketing Cloud), bought by Salesforce as ExactTarget in 2013. Job posts and community threads still use the shortcut mostly for it.

Salesforce, however, has started to use SFMC for the new kid on the block, Marketing Cloud Next. It has called that product just Marketing Cloud since Dreamforce 2026.

So when a Salesforce page or an AI answer says SFMC or Marketing Cloud, check what it builds on. If it builds on Data Extensions, Journey Builder and Automation Studio, it is MCE (Marketing Cloud Engagement). Data 360, Flows and Data Graphs mean MCN (Marketing Cloud Next).

Every SQL and SSJS article on this site is about MCE.

## Salesforce Marketing Landscape

We are living in interesting times. Also when it comes to Salesforce Marketing. The platform landscape is rapidly evolving, with new products being launched, old ones being retired, and all of them being renamed (more than once). It can be hard to keep up with all the changes and understand the differences between the various products.

In this article, I will explain the current state of the Salesforce Marketing ecosystem, its main products (or Editions as they are called by Salesforce), positioning, and try to guesstimate the future a bit.

> **Note: You Should Know**
>
> This article covers mid-2026 state of Salesforce Marketing products. The new solutions are rapidly evolving, and my opinions on them will change as they mature. I will be updating this article regularly to keep it up to date with the latest updates.

![Salesforce marketing products in orange and licences in blue, in three nested solution areas: Salesforce Marketing holds everything, Agentforce Marketing sits inside it, and Marketing Cloud Next (on Data 360) sits inside Agentforce Marketing. Data 360 spans all three areas and Agentforce 360 the inner two. Four blue licence bands each lead from an older product to a product in Marketing Cloud Next: Marketing Cloud Account Engagement through Marketing Cloud Account Engagement+ and Marketing Cloud Engagement through Marketing Cloud Engagement+ both to Marketing Cloud, which is licensed as Marketing Cloud Growth or Marketing Cloud Advanced; Marketing Cloud Personalization through Marketing Cloud Personalization+ to Salesforce Personalization; and Marketing Cloud Intelligence through Marketing Cloud Intelligence+ to Salesforce Marketing Intelligence.](https://mateuszdabrowski.pl/img/article/article-image-salesforce-marketing-landscape-light.webp)

Diagram: Salesforce marketing products and their licences, grouped by the solution areas they belong to. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1ZltU-M2EMe_Sk70BdfaqSQ7tskLZjgOrp3h2g7tDJ0p90JxDNHgPIztwEEn3727khzbiZ04wECaF_FD1tLuT6vVX86_5J70mUUEHAjrOrRLiUWOkYKAfLyZQrAdldcZAOrEQCYNxSwCI_RXJOFIZgBynuAtw_Erws6D-ILdnZL-P7rTJ2YezUfOIjO0-E763LXIIx7ArxTvPZD-UUAtMiL9wMe7T6RPsZfJXMR_yifoJEvm0McZNE-eOLSFgTsexjAAV-1xKKLivHQ6K04lnN5Fjzak93AOKaGvYhni_MCgQnuQyOFtRL4BJ_TrE37dQAzJ7UAcMuZZHcYZfvlWBwgGH-GxS_j9wHf9I_8crq6AcrcHcWXJ9C76LNKRSBKYN30y0RC6YMAtOIEDRBpjF381DANYnYNdYJEfwcKnGC66cy-SQ9vOIOEgGMiK5BEdAbLMkOWLxcIy48Abx8FB5mDuBqWB8GigB8IxA8GaB8KBxiAlJ5nyuwmbw4EYdawOp2wFW-B6_unRS7CdLLt_HWwW-aCTd8nPaeTncc0vKCey0-OKnx9wzY838huHDcgoAFPUesEKMEoD9-jsJcCKOX4aT-fDzm-Ao3M4nXSwWHZgSn18BXx8ia88O6sUP-RFIsfpBqoZx6HlukBdhZNxqnE6G3CKmhw8YJ99R-XYZeXqSmX2i_GdhOF0Psk6Z5NbmAm4Vv9kcB2cq08dTQwW0wSjhRT6G1cmORzGChLwvUrEzMTPex4G_P0C1rpT7EklVBTHcpbKVMe_KGZ7qQC2o-16_Lm03x72fkGetYbcO3KfCxk7SW9manma2Xj21tC1SBOxfFJiZx_Iy9bkfe49lzx2ko6lIi9tPHtr8r9OMiRxi_rkXbEXymgrd48aTeF4NYuia7i7TdxfETFVhGkZMClCKskWq2YHsVzHShllImNOeTL38uXeM6s9RbMiBhxr7Qke9Ah6n5xeL49oeYURQRu_41OjJELTVqr_moRz2E-O7SKka_LzMWlQSVo0n6OnRfIUXApd3QilZppxHtRMsz1ggnfXaORKZxMH0GbW-l7TEHDKCZ_LFrecFjzQKprzXEUrBo3FJt-GpDVFZgMbq8ISerpbf2pkBL4IoYfsXMbxus2j3pShwz0wHclnAx_nNUxR1_LQ0_MGvEUynu4Hc-OXhsq3PjAmTdgpO-NMN2tKHThcrlNLjs0JrIZ2OXye9s6t7Ea5mdWM8dYpvKFQraRwJRkvCodXKjpYDZqWhi_J9CEbXU_W5OjwXkBrhiDzVxeNe5nKgYxlhrVSXcDyUADUSqMJXEn3rGa_x7ya7H_PApBG6s1Zujb7SxvtFWmzqR5oJbCFjKwh41d21_tAxszUTMDYi_kmPkV2laXI5rIpou2cRGUXrXePIBH2k1O1ou22F9yMqgWpGlBu4P7fQbUFtHMx2tNatDOgHQpTZTfUrjDtd11qT6ltUaq-9EVUw5vuRQTPDes0rREW-Yto7i5RpA8iC0er8qns4h-6m-VqXnWieNfc1gnG6DYvjNLYpCmq9dkutK35A6QL-8A7onfElIJOW_6PkNfqaYL2eLATeTvKKv8vaEFVMomjG2Wh3J3g12VFhUCOOPiu8Af86Vil7lcxGYkM_MHnwvx-AvV0qNTMCd5KxFDOIWUrAe0Yz76Ho1_ytI9ntjUe3d4bB7RSpEvVyi5JqRbxye3xjeU7xyfJ4tti8R8)

The first thing to cover is the difference between solutions, products and licences in the Salesforce ecosystem. Solutions are areas that cover multiple products fulfilling a similar purpose. Each of those products have multiple licences with different feature sets and pricing levels.

For marketing, the broadest solution is Salesforce Marketing - it's an umbrella term for all marketing-related products offered by Salesforce covering marketing automation, real-time personalization, marketing intelligence, and frequently also loyalty management (through Salesforce Loyalty Management).

Inside of it is another solution area - Agentforce Marketing introduced at Dreamforce 2025. It encompasses all marketing-related products that leverage Agentforce AI capabilities to assist marketers in their daily tasks. The new Marketing Cloud product (more on that later) is part of this solution, but it also includes the old Marketing Cloud Engagement and Marketing Cloud Account Engagement (formerly Pardot) products once they get access to Agentforce features through new licences called Marketing Cloud Engagement Plus and Marketing Cloud Account Engagement Plus.

The final solution is Marketing Cloud Next - it includes only the new Salesforce Marketing products (across marketing automation, real-time personalization and marketing intelligence) built on the Data 360 (formerly Data Cloud) platform.

Within those solutions, there are multiple products (or Editions) available, each targeting different audiences and use cases. On the diagram above you can see that two of those - Agentforce 360 (formerly Agentforce) and Data 360 - are cross-solution and cross-purpose (that's why they have the 360 suffix along with the classic Customer 360 that encompases whole Salesforce ecosystem). Those two products evolved from standard function-oriented products to platform-wide technology supporting every facet of the Salesforce ecosystem.

The rest of the products are Marketing Automation platforms (Marketing Cloud Engagement, Marketing Cloud Account Engagement and the new Marketing Cloud), Real-Time Personalization platforms (Marketing Cloud Personalization and Salesforce Personalization) and Marketing Intelligence platforms (Marketing Cloud Intelligence and Salesforce Marketing Intelligence).

Each of those products have various licences available, each with different feature sets and pricing levels. I highlighted the new Marketing Cloud licences specifically, becauase in the past their names were used interchangeably with the product names, causing a lot of confusion.

> **Note: You Should Know**
>
> Salesforce is introducing new product names more frequently than ever before (and the bar was already set high). To keep up to speed with all the renames, check [Renameforce](https://renameforce.com/) - a community-driven sanity check for Salesforce product names.

Let's dive deeper into products supporting marketing automation, real-time personalization and marketing intelligence use cases.

### Marketing Automation Platforms

Salesforce currently offers three different marketing automation products under the Salesforce Marketing umbrella, each targeting different audiences and use cases:

![Salesforce Marketing Cloud Products Positioning, with the MD logo. One row per product, each with an arrow labelled targets to its audience. MCE (Marketing Cloud Engagement) targets B2C: B2C focused features; Enterprise & large businesses; Large teams with IT support. MCAE (Marketing Cloud Account Engagement) targets B2B: B2B focused features; Large & medium businesses; Small to medium teams. MCN (Marketing Cloud Next) targets D360: Both B2C and B2B; Businesses already running Data 360; Everyday marketing on unified data.](https://mateuszdabrowski.pl/img/article/article-image-salesforce-marketing-positioning-light.webp)

Diagram: Marketing Cloud Engagement targets B2C enterprises, Account Engagement targets B2B businesses, and Marketing Cloud Next targets B2C and B2B businesses that already run Data 360. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3VfbbtNAEP2V1QJ9QHbwJYmTPFRq0hQhtaWCSiDRPmzsdbPCl8i7bgkoEt_F5_AlzKzt4JC0NdBGbf1gy-Pd8Zw5c3Z3vtFLOrANyuBB7ZZrtWxq0F3MAoN6DFMAS3RdK0gQGUVpHpCTLA1yX0lykkqBSDF3hgbAMn8qFGQ2zziYysQeYfYrVK_x_yM6-FREoYSKuFVOXyHYoDMc-oUOnLZB5_DoQcQSbVd00G5bBp2Wxq_wtCwwMPwa4e30RgzgPIQBz-x9zx314e0APRj0JRg9C8N5geHMpeKxmQuDmIAk4mZhMYhkiTQlz0QIQyFCmPoRJyjQE10sFkYNnN0IXGcTOPcGcNewoGEddIdup1PC6t05rNjnvzHVBLYGyu7YNVROr6dRec4aqiHeWnQAAwx9X4XxbuXtAzhudcDHW5w1zTgObiSFM-rnsMjGZlyVwxl9tYtCWKb1aDReFsfIHjt2kUXb-6csgufJ0vMfMhonFxCtXsc3_bD9V2RdCikmIhIKsl68RLzG2MTxb2GsbfUKytxOjTLXKgrRttoNOXP1VXHmtb2-d_CfnOUAco2noTNaVru-7oynn99_EPBOwhSKhQck5AyXM3mW4Jdxong2y4TkZIdELLvgZJJL2HKkrIYcaqviLJbkSqgpeXNKZD6bpZnaGPKdMh37rKE4Ha__-MS5ty117vl-midqyyqdNFSp03Ufmkr9NIZj5HyDUIf3KtThNUItVLhDYh6IPF4T6fuYRRFRafVdy3Ub8kyaqbNteY9PncdbEucxHqrvXY6B27Ua6tHt2w9OjwVdaF1jar9Adm-iTGHTwy0UGilUaKG44VKBhEUZZ8GcZHmCx1aCHRmBmMot9pJn84DNybLUSJqQPBGhAJUjoG3olJu1Q1PZErYORfKZakqBY-iblp1VcSTWW_xAP8xMXEzVSsNV-KuPiXioh-jKSPC2kX8Y8Rw_7upKPGLJlCmICGf6lR066iTg2NjsoSljsKpBPfZw8qHutnTNBgKxQLADq9UxaBqGkkM4dhXEacWjwuVTyTK3blEXXagLyNF5_bBh1natBmliTfI0eXJ5Ssz6atIgT8mtaSodPok8nS8WvwA)

#### Salesforce Marketing Cloud Engagement

**Name history**: ExactTarget (ET) » Marketing Cloud (SFMC) » Marketing Cloud Engagement (MCE)

Marketing Cloud Engagement (acquired by Salesforce in 2013) is the oldest and most established of the three products. It is a robust and feature-rich platform that has been around for 25 years. It is designed for large enterprises and B2C companies with complex marketing needs.

And, as the only one of the three, it can work as a **standalone** Marketing Automation platform, without the need for Salesforce CRM. Its main unique selling point - not only among the Salesforce Marketing Automation products but also in the broader Marketing Automation landscape - is its **flexibility** and **customisability**. It can be tailored to fit the specific needs of any business, no matter how complex.

This flexibility comes at a cost - it can be **challenging** to set up and use to its fullest (especially for non-technical users), and there are tons of (first and third party) add-ons that add various features and capabilities to the platform. It's not an IT-driven tool like Adobe Campaign Classic, but definitely not a no-code tool like Oracle Eloqua. To make full use of its capabilities, you need a mixed team of skilled marketers, developers and administrators.

However, you are not left alone with that complexity - Salesforce has one of the strongest **communities** and the broadest pool of easily available resources in the Marketing Automation space. It's easy to find help when you need it - both in the form of free materials and paid people.

> **Note: You Should Know**
>
> I don't see Marketing Cloud Engagement being replaced or retired anytime soon. It is a mature and well-established product with a large customer base and a strong community. Salesforce is definitely slowing down investment in it, focusing more on integrations rather than net new features, but it is still being actively developed and supported. This is also proven by the new Marketing Cloud Engagement Plus licences providing synergy between MCE and the new Marketing Cloud product.

[Read my MCE Docs](https://mateuszdabrowski.pl/docs/category/salesforce/marketing-cloud-engagement/)

#### Salesforce Marketing Cloud Account Engagement

**Name history**: Pardot » Marketing Cloud Account Engagement (MCAE)

Marketing Cloud Account Engagement (acquired by Salesforce in 2013) is the second Marketing Automation Platform owned by Salesforce. It is a 20-year-old B2B focused solution that, a few years ago, became tightly integrated with Salesforce CRM. It's no longer available as a standalone product, and you need a Salesforce CRM licence to use it.

It is designed for medium to large B2B companies with relatively straightforward marketing needs. Lead scoring and grading, prospect tracking, lead nurturing and connection to Salesforce Sales Cloud are key strengths of the platform. It is user-friendly and fairly easy to set up, making it a good choice for small to medium marketing teams without dedicated IT support. It offers many drag-and-drop features (that in MCE either require or at least greatly benefit from a pro-code approach).

However, it is not as flexible or customisable as Marketing Cloud Engagement, and it lacks some advanced features. Just like Marketing Cloud Engagement, it has a strong community and a broad pool of resources available. Being available directly on the Salesforce Lightning Platform, you can even leverage your existing Salesforce CRM team to support it.

> **Note: You Should Know**
>
> While there is no official end-of-life announcement for Marketing Cloud Account Engagement available yet, Salesforce Account Executives are already mentioning it to new customers as one of the arguments to go for the new Marketing Cloud product instead. Feature parity between the two products is not there yet, but Salesforce is rapidly adding new features to the new platform. I expect the end of sales for MCAE (Marketing Cloud Account Engagement) to be announced by Connections 2027.
>
> All Marketing Cloud Account Engagement customers already receive access to the new Marketing Cloud product as well, so you can start experimenting with it and gradually move your marketing activities there.

#### Salesforce Marketing Cloud Next

**Name history**: Marketing Cloud \[on Core] (MCoC) » Marketing Cloud Growth (MCG) » Marketing Cloud Advanced (MCA) » Marketing Cloud Next (MCN) » Agentforce Marketing » Marketing Cloud (MC)

The newest of the three products, Marketing Cloud Next, is a fresh take on Marketing Automation. Announced in 2024 and declared **generally available** in June 2025, it is built from scratch on the Data 360 platform (also known as Data Cloud in the ancient days of early 2025), and leverages capabilities and integrations of other Salesforce products (especially the new hype champion - Agentforce 360).

Official marketing puts the entry-level **Growth Edition** as a tool for small businesses, while **Advanced Edition** targets larger, multi-brand organisations. Either way, an Enterprise (or higher) Salesforce CRM licence is a prerequisite just to get started - already a stretch for a product pitched at small businesses. It is not a standalone Marketing Automation platform like Marketing Cloud Engagement, but rather a complementary product for Salesforce CRM.

Don't let the SMB marketing fool you though. The prerequisites alone (Enterprise CRM, Data 360 and [the credits it consumes](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#what-marketing-cloud-next-bills-in-data-360)) cost more than a small business with basic needs should spend on marketing automation.

So who is it for? **Businesses that already run Data 360 for other reasons and need everyday marketing on the same data.**

If your sales, service or analytics teams already unify customers there, Marketing Cloud segments and personalises on that model directly. You don't need a connector or a second copy of the data, and there is no second platform to maintain.

By everyday marketing I mean newsletters, nurture and follow-up flows for one brand, on email and SMS, personalised from a handful of fields.

Why only everyday? Because the platform still breaks on the complex cases that MCE handles routinely.

Share a workspace, and the workspaces you share it with see all its content, your drafts included. You can't pick a single email or folder. Workspaces share all or nothing.

When workspace A shares with B and B shares with C, content from A reaches C only if A shares with C directly. Sharing covers one hop only.

Once you [relate a workspace to a Business Unit](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/), it shares only within that unit, and you can't undo the relation.

Without a Salesforce Personalization licence, the org, or each Business Unit, personalises from one profile data graph at a time, and SMS and WhatsApp read only that default one.

A graph also stops at 25 objects and 200 fields, and it keeps at most 1,000 related records under each parent record. For example, a customer with 3,000 orders appears with 1,000 of them. The default is 100, picked by record ID rather than by date unless you set a sort order, and the graph drops the rest without an error.

Multi-brand programmes with shared content and personalisation over a large data model meet all of these limits at once.

What it is not built for is real-time marketing, despite the **Real-Time Segments** headline. Most of the platform runs on a batch cadence:

- Standard segments publish every 12-24 hours.
- Data graphs refresh on a schedule between 30 minutes and once a day (or within minutes in streaming mode).
- Flows triggered by automation events start within about 15 minutes of the event.

Real-time segments do exist, but you get 35 per org, each limited to one engagement DMO and one streaming event with no exclusions. Their events also bill on the same Sub-Second Real-Time meter as Salesforce Personalization.

Fast sends are possible through on-demand flows called over the API. However, each call must include the person's Individual ID from Data 360. Your source system has to know that ID for every customer it messages.

The rest of the data arrives with the call anyway. That leaves Data 360 little to add to these sends, and the Transactional Messaging API in MCE is the more mature option for the same job.

Marketing Cloud focuses on a drag-and-drop interface, rich segmentation with Data 360 and automated marketing operations with Agentforce for Marketing that can automatically create briefs, emails and customer journeys in Flows. It's rapidly closing feature gaps - AMPscript support, a native data store (Marketing Objects), Business Units, and dedicated IPs all shipped for the first time between Spring and Summer '26. It's heavily developed and rapidly catching up to Marketing Cloud Account Engagement with B2B focused features, but still not a perfect match and not even close in terms of stability.

> **Note: You Should Know**
>
> Salesforce Marketing Cloud is undoubtedly where Salesforce's Marketing Automation investment is heading, and it has real potential to compete with the modern platforms on the market. For now, though, treat it as an experimentation ground rather than a destination: ideal for existing MCE & MCAE customers exploring what's new through Plus licences, but not something I'd bet a standalone, net-new implementation on just yet - unless Data 360 is already in place and your marketing is everyday campaigns that can wait minutes to hours for fresh data. Then it is the shortest path to marketing on the data you already pay to unify.

#### Marketing Automation Platforms Comparison

| Feature/Aspect                    | Marketing Cloud Engagement                                       | Marketing Cloud Account Engagement          | Marketing Cloud (MC)                                               |
| --------------------------------- | ---------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| **Target Audience**               | Large & Enterprise B2C                                           | Medium & Large B2B                          | B2C & B2B businesses already running Data 360                      |
| **Use Case**                      | Complex and business-specific marketing                          | Lead focused and sales aligned marketing    | Everyday campaigns on unified Data 360 data                        |
| **Salesforce CRM**                | Optional                                                         | Required                                    | Required                                                           |
| **Flexibility & Customisability** | High                                                             | Moderate                                    | Low                                                                |
| **Ease of Use**                   | Moderate                                                         | High                                        | Moderate                                                           |
| **Setup Complexity**              | High                                                             | Low                                         | Moderate                                                           |
| **Key Features**                  | Advanced segmentation, complex journeys, and heavy customization | Lead scoring, grading and prospect tracking | Data 360-native segmentation, agentic support, and newest features |
| **Community & Resources**         | Strong                                                           | Strong                                      | Growing                                                            |
| **Pricing**                       | High                                                             | Moderate                                    | It's complicated                                                   |
| **Ideal For**                     | Businesses with complex needs and IT support                     | B2B companies with straightforward needs    | Data 360 customers adding everyday marketing on the same data      |
| **State**                         | Well established product                                         | Looming end of life                         | Generally available work in progress                               |

### Real-Time Personalization Platforms

Salesforce currently offers two different real-time personalization products, each targeting different audiences and use cases - the legacy-but-still-best Marketing Cloud Personalization (formerly Interaction Studio) and the new-but-not-so-best Salesforce Personalization (SP).

#### Marketing Cloud Personalization

**Name history**: Evergage (EVG) » Interaction Studio (IS) » Marketing Cloud Personalization (MCP)

Marketing Cloud Personalization (acquired by Salesforce in 2020) is a mature and powerful real-time personalization platform. Multichannel-enabled, drag-and-drop-focused, AI-driven, MCP (Marketing Cloud Personalization) has it all.

Before the acquisition by Salesforce, Evergage was a standalone platform, but since then it has been integrated with Marketing Cloud Engagement and cannot be purchased separately (unless you smile to your Account Executive really hard to get it for your Marketing Cloud Account Engagement). It is designed for medium to large B2C companies with complex personalization needs. It offers a wide range of features, including web, app, email and API-based personalization, product recommendations, A/B testing, and analytics. It is highly flexible and customizable, allowing businesses to tailor the platform to their specific needs.

> **Note: You Should Know**
>
> While there is no official end-of-life announcement for Marketing Cloud Personalization available yet, Salesforce is not investing in it anymore and focusing on the new Salesforce Personalization product instead. The product hasn't seen any major updates in the last two years, and there is no roadmap for future development. What's more, Salesforce is quietly introducing new limits and restrictions to the existing MCP customers through documentation, making it less attractive. However, if you are using Marketing Cloud Engagement, it is still the best option for real-time personalization. It is a mature and powerful platform with straightforward pricing that can deliver powerful results.

[Read my MCP Docs](https://mateuszdabrowski.pl/docs/category/salesforce/marketing-cloud-personalization/)

#### Salesforce Personalization

**Name history**: Einstein Personalization (EP) » Salesforce Personalization (SP)

Salesforce Personalization is one of the newest products in the Salesforce Marketing ecosystem. Announced in 2024 as Einstein Personalization (restricted GA that summer), renamed Salesforce Personalization in Spring '25, and declared **generally available** alongside Marketing Cloud's Growth and Advanced editions in Winter '25. It is built from scratch on the Data 360 platform, leveraging its capabilities and integrations with other Salesforce products. It is designed to work in tandem with Marketing Cloud and other Salesforce products, providing real-time personalization capabilities that utilize your entire Salesforce ecosystem. It also leverages Agentforce and the Lightning Platform to provide a no-code, drag-and-drop interface that is easy to use and set up - on web, at least.

Its most distinctive recent capability is **Agentforce Adaptive Websites**: visitors chat with an embedded agent that dynamically curates page content and recommendations from the conversation itself, instead of relying purely on pre-built Decision and Targeting Rule logic. MCP has nothing quite like it. The DevOps side has grown up too - **Data Kits** now let you promote Recommenders, Engagement Signals and Objectives from sandbox to production through Data 360's Package Manager, and a no-code **Sitemap Builder** Chrome extension removes the need to hand-write tracking JavaScript (your milage might vary depending on the website architecture).

> **Note: You Should Know**
>
> Similarly to the new Marketing Cloud, Salesforce Personalization is another "GA in name, alpha/beta in practice" product - just split by channel rather than by feature. It's been officially generally available since Winter '25, and on web it's genuinely caught up in places: proper Experiments (A/B testing with lift and chance-to-beat-control analytics), both rule-based and objective-based Recommenders, Attribution Intelligence, and Adaptive Websites are all real, documented, GA capabilities.
>
> Off web, it's a different story: mobile app personalization only reached its own GA milestone in July 2026, Experience Templates - the no-code layer that lets a marketer render a Decision's content without engineering - only support the Web channel (Salesforce's own product UI states "Mobile Experience Templates will be supported in an upcoming release," no date given), and mobile engagement tracking (view/click/conversion back to a Decision) has no documented path at all.
>
> On top of that:
>
> 1. There is now a partial migration path: a Sitemap Converter automates the sitemap and tracking-layer conversion from MCP to Data 360, complete with an Errors/To-Do/Review report. It only covers sitemap and data ingestion though - personalization campaigns, recommenders and targeting logic still need rebuilding from scratch, and there is still no indication SP will ever reach full feature parity with MCP's broader, more established multichannel array.
> 2. The configuration UX is also still noticeably worse than MCP's - expect more clicks and a less intuitive object model to reach the same result.
> 3. Due to it being built on Data 360, it uses Sub-Second Real-Time Event Credits - the second most expensive credit type after Profile Unification Credits (also required) - making it a costly alternative to the more powerful MCP.

#### Real-Time Personalization Platforms Comparison

| Feature/Aspect                    | Marketing Cloud Personalization                                                  | Salesforce Personalization                                      |
| --------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| **Target Audience**               | Medium & Large                                                                   | Small & Medium                                                  |
| **Use Case**                      | Complex and business-specific personalization                                    | Personalization leveraging Data 360 information                 |
| **Salesforce CRM**                | Optional                                                                         | Required                                                        |
| **Flexibility & Customisability** | High                                                                             | Moderate                                                        |
| **Ease of Use**                   | Moderate                                                                         | Low                                                             |
| **Setup Complexity**              | Moderate                                                                         | High                                                            |
| **Key Features**                  | Multichannel personalization, AI-driven recommendations, and heavy customization | Adaptive Websites, and Data 360-native integration              |
| **Community & Resources**         | Strong                                                                           | Growing                                                         |
| **Pricing**                       | Moderate                                                                         | It's complicated                                                |
| **Ideal For**                     | Businesses with personalization and recommendation needs                         | Businesses with small volumes and huge margins                  |
| **State**                         | Well established product                                                         | GA since Winter '25, mobile & no-code tooling still catching up |

### Marketing Intelligence Platforms

Salesforce currently also offers two marketing intelligence products (on top of the basic out-of-the-box reporting solutions available in each previously mentioned tool). The legacy Marketing Cloud Intelligence (formerly Datorama) and the new Salesforce Marketing Intelligence (MI).

Similarly to the real-time personalization products, the old one is a mature and powerful platform acquired by Salesforce and currently being left to rot without updates, while the new one is part of the new built-on-data-cloud batch of products, still in its infancy.

As I don't have much experience with either of them yet, I won't go into details here.

## Salesforce Marketing Future

As you can see, the Salesforce Marketing product (and naming) landscape is changing a lot. We are currently in a stretched transition period where old and new products coexist. What does it mean for you?

### For Implementation Partners

If you are an implementation partner, the current landscape is both a challenge and an opportunity.

#### Partner Opportunities

On one hand, the transition period means that there will be a lot of new business for you. Customers will need help with migrating from old products to new ones and setting up the new features.

- **Easy Leads**: You don't have to go through the full sales funnel. Your past successful implementations of MCE & MCAE are the best leads for introducing the Next features.
- **New Audiences**: If you are focused only on Salesforce Marketing solutions, you can now tap new SMB & AI-hype-driven audiences that the fresh offerings target and extend your pipeline.

#### Partner Challenges

On the other hand, it means that you will need to invest in learning.

- **Continuous Evolution**: The new products are still evolving. There will be a lot of changes and updates in the coming months and years - not just to the Salesforce Marketing products, but also to Data 360 and Agentforce 360 platforms. There will be a lot of relearning and replanning along with a constant feed of new features and approaches requiring constant effort to keep up with.
- **New Stack**: It won't be easy for your team. New products are built on Data 360 and Agentforce 360 within the Lightning platform. Too marketingy for your CRM people, too CRMy for your marketing people. Your implementation teams will need to learn completely new skills to delvier the projects.

The next few years will be a balancing act between leveraging your existing expertise for ongoing implementations and investing in building new skills. But if you can do it, you will position yourself as a leader for the Next Marketing Cloud era.

### For Specialists

If you are a Marketing Automation specialist, you will have challenging times ahead.

#### Data 360 Foundation

One thing is clear - Data 360 will be the foundation of Salesforce Marketing going forward. If you want to stay relevant, you need to learn how to work with Data 360 and leverage its capabilities. This includes understanding data modelling, segmentation, audience building, and data governance.

Don't stop at certification - go deeper and focus on data. Every single new Salesforce Marketing product will leverage this knowledge.

#### MCAE Specialists

If your specialty is Marketing Cloud Account Engagement, you have the advantage of already being familiar with the Salesforce CRM platform. However, the new Marketing Cloud is (somewhere) soon to replace MCAE (and is already offered for free to existing customers to facilitate this move). You don't have much time to learn the new tool.

Dive into Data 360 and Agentforce 360 to be ready for the change. Explore the new Marketing Cloud product, experiment with its features, and start building your expertise leveraging the free licence existing MCAE customers already have (or SDO if you work for a Partner).

#### MCE Specialists

If you are a Marketing Cloud Engagement specialist, you have more time on your hands. MCE is not going anywhere soon, and there will be a need for skilled people to support existing customers for years to come.

However, you should start learning the new Marketing Cloud quickly as well. Marketing Cloud Engagement Plus licence is already here. It not only provides existing customers with access to the new product but also bring unique features based on the synergy between the two products.

With it even if your MCE platform is safe for years to come, you still need MC Next (and Data 360, and Agentforce 360) skills to deliver full value of the tool.

> **Note: You Should Know**
>
> In all scenarios, you should start getting familiar with the Salesforce CRM platform. Flows, Apex, LWC, Sandboxes, DevOps - those are the skills that will help you work effectively with the new Salesforce Marketing products.

### For Customers

A lot depends on whether you are already using any of the existing Salesforce Marketing products or not.

#### Looking for Marketing Automation Platform

If you are looking for a Marketing Automation Platform and the Salesforce offering looks interesting to you (for example, because you are already using their CRM or need an extremely flexible and powerful platform), the [Marketing Automation Landscape](https://mateuszdabrowski.pl/sites/faq/salesforce/what-is-the-difference-between-sf-marketing-clouds/#salesforce-marketing-landscape) section should help you choose the right product for your needs. The rule of thumb is:

- If you need a complex and highly customisable solution, go for **Marketing Cloud Engagement**.
- If you use Salesforce CRM and need something simpler, B2B focused, with good support and maturity, go for **Marketing Cloud Account Engagement**.
- If you are a Salesforce CRM user already running Data 360 and want everyday marketing on the same unified data (one brand, campaigns that can wait minutes to hours for fresh data), go for the new **Marketing Cloud** - don't be misled by its Growth Edition's small-business marketing or its real-time headline.

> **Note: You Should Know**
>
> This advice is valid for now, but I will need to update it in a year, max two, with how fast the new Marketing Cloud product is evolving.

#### With Marketing Cloud Account Engagement

If you are using Marketing Cloud Account Engagement, you likely already have access to the new Marketing Cloud product. If you don't know anything about it, contact your Salesforce Account Executive.

Start experimenting with it and gradually move your marketing activities there. Keep an eye on the new features being added, and plan your migration accordingly. The winter for MCAE is coming.

> **Note: You Should Know**
>
> There is no MCAE to MC migration solution as of now. You will need to plan and execute the move on your own. However, having both products available at the same time and cost gives you the opportunity to do it gradually, testing and learning along the way. Don't wait for the added pressure of a deadline - start checking it now and consider using it for new use cases to limit technical debt.

#### With Marketing Cloud Engagement

If you are using Marketing Cloud Engagement, you are safe (for now). However, your team should start getting familiar with Data 360 and the new Marketing Cloud product. Marketing Cloud Engagement Plus licences are already here (and you will have them by the next renewal period at the latest).

MCE+ will not only provide you with the new Marketing Cloud product licence but also bring synergy between the two products (Multi-Journey management through Flows, Digital Wallet, etc.). You don't have to worry about your existing implementation. But to deliver the full value of the Salesforce Marketing ecosystem, your team will need to master the new tool as well.

> **Note: You Should Know**
>
> Before jumping on the new Marketing Cloud Engagement Plus licence make sure you understand its pricing model well. Moving to plus means you are no longer using [SuperMessages](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/licence-limits/#super-messages) - even for MCE - but rather shared credits across both MCE & MC. Most of the new features also require Data 360 credits. Make sure you understand the new pricing model well to avoid unpleasant surprises.
