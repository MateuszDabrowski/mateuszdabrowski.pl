# MC Next Business Units

> Business as unusual. Marketing Cloud Next Business Units reuse an MCE name for a new, different Data Space architecture - with decisions you can't undo.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-30  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## MCN vs MCE Business Units

If you've configured [Business Units in Marketing Cloud Engagement (formerly Salesforce Marketing Cloud)](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/webinars/mce-account-architecture/), forget most of it. Marketing Cloud Next (MCN) reuses the name and little else. Marketing Cloud Next Business Units are a ground-up redesign, not an evolution of the MCE (Marketing Cloud Engagement) model.

| Area          | Marketing Cloud Engagement                                                                    | Marketing Cloud Next                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Navigation    | Each Business Unit is a separate access through a picker                                      | Single org login with data from all Business Units you have access to                                         |
| Hierarchy     | Mandatory parent/child, parent has access to data of all children                             | None - flat list, a user can belong to several                                                                |
| Data Sharing  | Parent BUs can access data of children plus there are Synchronized and Shared Data Extensions | No sharing - each Business Unit has its own Data Space                                                        |
| Content       | One content space per BU, plus option to easily share across BUs                              | Multiple content workspaces per BU, but very limited cross-BU reuse only as copies via Common Assets          |
| Number of BUs | Unlimited                                                                                     | 2 included with Advanced Edition, up to 150 total as a paid add-on (raised from 50 in the Summer '26 Release) |

> **Note: You Should Know**
>
> **Business Units require MCN Advanced Edition**. Growth Edition doesn't support them at all. If you're considering a Business Unit rollout and don't have the Advanced licence, talk to your Account Executive right now. That is, if after this article you still think the new BUs are the right way to go.

In MCE, Business Units form a parent/child hierarchy. You open one, see only its data (plus shared data, like Shared Data Extensions), and the parent can see down into every child.

MCN drops the hierarchy entirely for a flat list of Business Units, with no parent and no child. Instead of opening a Business Unit, users log into the org and see everything they have access to at once (one or many Business Units). A badge on flows, campaigns and content items tells them which BU a record belongs to.

Without the context switch, a marketer with access to three Business Units in MCN sees three Business Units' worth of segments, flows and content in one place, told apart only by a badge. It's more convenient day-to-day, but it's also a lot easier to misclick your way into the wrong Business Unit's send. That's the trade-off to internalise before anything else.

Plan your permission sets accordingly - the platform won't stop a multi-BU user from picking the wrong one.

Structurally, a Business Unit in MCN is also a thin, marketing-focused layer sitting on top of exactly one [Data 360 (formerly Data Cloud) Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm). A Data Space is Data 360's own partition (a hard wall around a slice of your data), and by design **you cannot share data, content, campaigns or access controls across that wall**.

A Business Unit doesn't add a second wall on top - it just gives marketers a friendlier way to work with the wall that's already there. That's why almost every architecture decision below comes back to a Data Space question, not a Business Unit one.

---

## Decision You Can't Undo

Before touching anything in Salesforce, check the constraint that makes this a real architecture decision rather than a config toggle:

1. Each Business Unit is connected 1\:1 to a Data Space.
2. Once a Business Unit is created, it **cannot be deleted - only deactivated**.
3. Deactivation is permanent and [can't be undone](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_deactivate_business_units.htm\&type=5).
4. Deactivation doesn't free up a related Data Space - **it can't be reused by any other Business Unit, active or new**.
5. There is no clean duplication method for Business Units.

Undoing a wrong Business Unit decision means rebuilding all marketing assets and recreating a Data Space with all its Data 360 configuration from scratch. Whether a deactivated Business Unit's slot even returns to your entitlement is undocumented (ask your Account Executive before counting on a replacement).

That's a lot of work and a lot of risk - plan carefully before creating any Business Units.

> **Note: You Should Know**
>
> Deactivating a Business Unit freezes it rather than erasing it. Once it's deactivated:
>
> - Members lose access to its Data Space and workspaces, unless they hold separate direct permissions.
> - All Agentforce and generative AI capabilities switch off for it.
> - It drops out of campaign creation and Marketing Performance filtering entirely (dashboards for it become inaccessible).
>
> But content and configuration survive - segments stay editable (their flows can't be activated), and content can still be copied out to Common Assets. Existing DLO filters remain in place, and you can remove (but not add) members and unassign (but not add) channels.
>
> Before you can deactivate a Business Unit, every flow tied to its campaigns must already be deactivated, and Marketing Performance must be uninstalled for it. You also can't deactivate the last remaining active Business Unit in an org.
>
> P.S. Don't confuse any of this with the unrelated "Remove Business Units" flow inside MCE's Distributed Marketing Administration. It's a different, older feature for a different kind of Business Unit record (one that does allow deletion under some conditions), and it has nothing to do with the Marketing Cloud Next Business Units covered here.

This is why the decision in the next section deserves proper planning rather than a Friday-afternoon click-through.

---

## MCN Business Unit Decision

Every Business Unit conversation comes down to the same two questions. Do you need to separate data by region? And do you need to separate it logically (by brand, team or business line)?

The answers route you to one of three architectures.

![Flowchart. Start leads to the question Regional data separation required? Yes leads to Multiple Data 360 Orgs. No leads to the question Logical/team separation required? There, Yes leads to the question Are you sure?, where Yes leads to Multiple Business Units in one Data 360 Org. The No of Logical/team separation required? and the No of Are you sure? both lead to Single Data Space, Workspaces & Permissions.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-decision-light.webp)

Diagram: regional separation leads to multiple Data 360 orgs, confirmed logical separation leads to multiple Business Units, and everything else stays in one Data Space with Workspaces and permissions. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3ZZdb5swFIb_iuV9aKtIZgwBykWnNl1603RT16ma1l54xEmsEshsWNpN_e87NoEmSkZYt6jtuCCxseE9j18fn5_4Ow5tCzP4wXbbIW2CLbwHjX4XnYB0dJAr4KkU-pSITIVoNhbRGDEZjUUGBHPJYYLWXtrDKnH2NfMyliP91S4OvxTfVhkYbz4RVqQXp7MzLiciYdqlFp7q4dc47FAL3-CQuqBV6b4ZyKXEwmMcugF0_oCHhEAH008P9G0I73zmmAvedKpbvuvv-j1oncP0dgfmxXrkWbHaRomZ1TMXtHowzrPwDnR6RCN5oYXeqIxPWrmwUAtCjHmr6LGQYolqKS7FUMcE2M4lm87l4ojF0asZaiEavDZ0ro-BaDfNYVOEjoV5HIupEhBeJnN-C5dVQPpmLxM65JFQ2lh3fKhr-Ng2XQTkewaQTeoI9bwDp9MpCVWtVUKnfAQfZbFxFVJ8yqTxN5KQRITkg7clPrtrv6P2NvCRtkfRDpqtAnTrANKmAKnvbQ_gcToSEMWbjLPJk-Kn7nZ3DUGfbh_hvuToJs2RVvSguOr2aypHqlFOI8WmpYvAKAkMsID8i6zWz-NMQMxIn3XI8Qh6X4h7hGluorX-ATe6S7bPbfnYu0hEgqDOWML5cDRr9yycvDFvgNN2A4PTCdw1-7YWp33oO93dEmfVWnO4GjEFtY9TFvGL5DyVV0r_Vegl-qCFKZ1Q1OOkGVdH8LwobMPEK2zQOIRA5VTVVmVJM02lKYfgp_U1zbJ0slR1mUN9cUyWTvUAgzjRt7UehRHP9cM9s6p9loxZBpL0zKjsh6I6GfABTNrXXZINRA4hBQvh0MbhrOiUYjTOlkKZ57vFQTEfZluPxsLHppA0yzsQOhYoyUMK51A6HCoOauxSw1lpxc9czU3l3JkKyFxWbJz7s1m3zvQB1vk3ZEi7U4fmJN1Axm1Ohm50zbyoeCyu2cBms20694ezxjZV-n4au2qjdbzm-XPVF6vmKWuF_8Y9_t_waeqfiuMTMtDl7e0v)

**Single Business Unit & Data Space, with Workspaces and Data 360 governance for separation** is my default recommendation. Keep everyone in one Data Space and use content Workspaces plus Data 360's RBAC/ABAC policies (and Salesforce Core's record-level security downstream) to separate teams logically. You get unified segmentation, shared Flows, global campaigns and out-of-the-box company-wide reporting.

The catch? None of that governance layer reaches what a segment or Calculated Insight computes (yet?) - more on that in [Where Row-Level Security Stops](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#where-row-level-security-stops) below.

It's not perfect, but it's the one to default to unless you have a concrete reason not to.

**Multiple Business Units & Data Spaces, one Data 360 org** is the right call when you need structurally separate databases, brands or campaign scopes that must never mix - a consortium of otherwise-independent brands is the textbook case. You get real walls (separate DMOs, separate identity resolution, separate everything), but you lose the sharing convenience described below.

**Multiple Data 360 Orgs** answers one specific problem, a legal obligation to keep data in separate data centres (US vs EU residency requirements, for instance). Nothing short of separate orgs satisfies that - a Business Unit & Data Space inside the same org is still the same org, running on the same infrastructure footprint.

Of course, with separate orgs you still have the choice of going single or multi-Business Unit inside each org, to add even more fun to planning.

Don't reach for options two or three by default - they come with real limitations and costs that you can't undo.

I'd stay on the default until a requirement forces the split.

---

## MCN Business Unit Trade-offs

Splitting Data Spaces (and therefore Business Units) partitions more than your data - almost every feature of Marketing Cloud Next splits along with it in some way.

A single Data Space keeps the platform's native cross-team features intact. But it pays for that with softer, permission-based separation rather than a structural one (and a few gotchas to be aware of).

Let's go through the trade-offs one by one.

### Data

I'd default to single BU and split only when the manual-filter risk on segments and insights is a hard blocker, not a preference (see [Where Row-Level Security Stops](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#where-row-level-security-stops) below).

| Data     | **Single Business Unit**                                                                                                                                                                                                                   | **Multiple Business Units**                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros** | One identity resolution, one set of Data 360 RBAC/ABAC governance policies - real object/field/row-level access control, no per-Data-Space overhead.                                                                                       | Fully separate DMOs with separate identity resolutions per Business Unit - a structural wall, including the system-run access used by segments and Calculated Insights. |
| **Cons** | Row-level security isn't enforced during segment or Calculated Insight execution as they are run as system - manual filters are still required there to get the right data, and users can perform operations outside their intended scope. | A real work and licence-cost multiplier per Data Space.                                                                                                                 |

### Segments

If "a segment can never accidentally include the wrong group" is a hard requirement, this is the row that tips you toward splitting. Otherwise, a single Data Space with disciplined filtering is cheaper and easier to manage.

| Segments | **Single Business Unit**                                                                                                                                         | **Multiple Business Units**                                                                                                                                                                                                                                              |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Pros** | Segments apply globally and are easy to copy between teams within the same Data Space.                                                                           | Strictly isolated per Data Space, so a segment always returns only that Data Space's data - no filter to forget.                                                                                                                                                         |
| **Cons** | Regional teams must remember to filter by their own scope (e.g. always adding a region condition) - nothing stops a segment from including everyone by accident. | Reusing a segment definition across Data Spaces means redeploying it, not sharing it live - Salesforce's own **Data Kits** feature does this natively, but it's a re-package, re-deploy and re-configure every time you want to share or even update a segment cross-BU. |

### Consent

Consent is recorded against a **Contact Point** (an email address or phone number), and the Contact Point resolves to a Unified Individual through your Identity Resolution ruleset. A Unified Individual, like every other Data 360 object, lives inside exactly one Data Space.

That's key, because Business Unit setup also lets you mark a Communication Subscription or channel as available to "all" Business Units. It's easy to read that as "consent is shared org-wide once I flip this". It isn't.

That setting only controls whether a subscription can be *selected at send* from a given Business Unit, not whether a person's actual consent status is visible there.

| Consent  | **Single Business Unit**                                                             | **Multiple Business Units**                                                                                                                                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Pros** | One consent record per person per contact point - nothing to sync, nothing to drift. | Consent is as walled per Data Space as everything else - a regional Business Unit can never accidentally act on another region's consent state.                                                                                                                                                                                      |
| **Cons** | None                                                                                 | The same person duplicated across Data Spaces (a [Global Business Unit](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mc-next-global-bu-pattern), or per-brand Business Units with overlapping customers) means duplicated, independent consent records - and nothing syncs them automatically. |

A missing consent copy is a safe failure, not a compliance risk on its own, because Marketing Cloud Next defaults to implicit opt-out (no consent record found means suppressed). The risk is opt-out propagation.

Two duplicated copies of the same person's consent record are, by construction, two separate records. An unsubscribe captured against one Business Unit's copy has no documented mechanism that automatically writes the same opt-out into that person's copies in other Data Spaces. And Data 360-to-Data 360 Data Sharing (covered later) is built for sharing between separate *orgs*, not between Data Spaces inside the same org.

If your architecture can duplicate people across Business Units, build the consent propagation step yourself - a scheduled sync, a Flow, or routing consent changes through every ingestion pipeline.

Don't assume that "available to all Business Units" covers it.

### Content

Workspaces solve team-level separation, and only the very limited Common Assets covers real cross-Business-Unit reuse. If you plan on sharing content a lot, multiple BUs will make it worse for you. Content is not a reason to split.

| Content  | **Single Business Unit**                                                                                                                            | **Multiple Business Units**                                                                                                                                                                                                                                                                                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros** | Unified asset management and high reuse across the org, with Marketing Workspaces still letting you separate assets by team/region/other structure. | Nothing really - Workspaces inside a single Data Space already deliver the same separation.                                                                                                                                                                                                                                                                                                                       |
| **Cons** | None                                                                                                                                                | Content and assets are siloed per Data Space/Business Unit by default, and reuse across Business Units is limited. **Common Assets** lets any Business Unit post content to a shared library that any other Business Unit can pull a copy from, but merge fields land as placeholders that need re-resolving before the copy can publish, and access can't be restricted to specific Business Units once enabled. |

### Campaigns

Campaigns are hard-assigned to a Business Unit at creation, and that assignment can't be changed later. If you need to move a campaign between Business Units, you have to rebuild it from scratch in the target Business Unit.

| Campaigns | **Single Business Unit**                                                                                                                                                                                                                        | **Multiple Business Units**                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros**  | Global, with visibility manageable through the standard Salesforce Core Campaign sharing model - the campaign owner opens **Sharing** on the record and adds a user, public group, role or territory, same mechanism Sales Cloud campaigns use. | Matches the rest of the structural wall for what a user can *do* with a campaign - building it only exposes segments/content from its own Business Unit. |
| **Cons**  | None                                                                                                                                                                                                                                            | A campaign's **Business Unit assignment** is locked at creation and can't be reassigned, ever.                                                           |

### Flows

Rebuilding a flow in each Business Unit is more setup than a straight copy, but it's a one-time cost per flow, not an ongoing one. Flows are rarely decisive on their own.

| Flows    | **Single Business Unit**                                                                                                                                                                                                                                                                                                                                  | **Multiple Business Units**                                                                                                                                                                                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros** | Run in a single, unified environment. A campaign flow's visibility follows **Campaign Flow Sharing Settings** - private by default, then inherited from its Associated Record (the Campaign) or set explicitly via admin-defined category/subcategory sharing rules or manual per-record sharing, the same Salesforce Core sharing pattern Campaigns use. | Isolated per Business Unit, matching the rest of the structural wall.                                                                                                                                                                                                                                                     |
| **Cons** | None                                                                                                                                                                                                                                                                                                                                                      | Flow sharing itself isn't Business-Unit-aware - a flow's record can technically be Core-shared to a user in another Business Unit - but that only grants visibility. The flow still can't be pointed at another Business Unit's segments or content, so meaningful reuse means rebuilding it in the target Business Unit. |

### Reporting

Single Business Unit gives you less configuration and more flexibility in controlling who sees what. Going Multi-Business Unit won't provide you any value and might actually complicate things.

| Reporting | **Single Business Unit**                                                                                                                                                                                          | **Multiple Business Units**                                                                                                                                                                                                                                                                                                                                    |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros**  | Out-of-the-box, company-wide Marketing Performance reporting that respects record-level access automatically - the same report can show region-locked, multi-region or global data depending on who's viewing it. | The dashboard experience stays unified even with many Business Units - a Business Unit picker filters both the Insights and Deliverability tabs, so nothing gets rebuilt per Business Unit.                                                                                                                                                                    |
| **Cons**  | None                                                                                                                                                                                                              | Every Business Unit still needs its own dashboard install, and installation is order-dependent. The picker only switches between Business Units - blending them into one number means aggregated [DLO Filters](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#governance-and-market-scoped-access) or an external BI tool. |

### Domains

Domain separation is not a Business Unit feature but a channel-assignment choice, and a strict one.

An authenticated domain is [assigned to all Business Units or to exactly one](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_set_up_marketing_channels.htm\&type=5) - never a subset. Assign a domain to one Business Unit and every other Business Unit's picker locks it away until you unassign it from its current owner.

That's less flexibility and more domain configuration, but Multi-BU adds enforcement - users won't be able to send from a wrong domain.

| Domains  | **Single Business Unit**                                                                                                                                | **Multiple Business Units**                                                                                                                                                                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros** | One shared pool of authenticated domains and Sender Profiles. Users pick which to use per send - separate brand domains are possible without any split. | Channel assignment becomes structural: a Business Unit with only its own channel assigned can't send from another brand's domain, no discipline required.                                                                                                                                                   |
| **Cons** | Nothing stops a user from picking the wrong domain for a send - separation is process, not enforcement.                                                 | More domains to authenticate and maintain (SPF/DKIM each) - a domain cannot be shared by just some of the Business Units, so if it shouldn't be global, you will need separate subdomain for every single Business Unit. A domain in the all-Business-Units pool still shares its reputation with everyone. |

> **Note: You Should Know**
>
> The per-Business-Unit domain picker allows up to 10 selectable channels. And only one authenticated domain in the whole org can be used for custom link shortening (one slot, regardless of how many per-BU domains you authenticate). Plan around both ceilings.

### Sending IP

Whichever architecture you land on, **sending IPs are managed at the org level in MCN, not per Business Unit**. There's no dedicated-IP-per-BU option to carve out, because Salesforce auto-manages the entire IP pool for the org. Read more about it in the [MC Next IP Warming & Deliverability](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/) article.

### Brand

If "multiple brands" only means visual styling, stay single (Brands already solve it). Split only if those brands also need strictly separate data.

| Brand    | **Single Business Unit**                                                                                                     | **Multiple Business Units**                                                                                                |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Pros** | Multiple brands can be configured, and users choose which to apply per asset - lightweight, no Business Unit split required. | Each Business Unit can have only the relevant brands                                                                       |
| **Cons** | Users need to pick the right brand for content.                                                                              | No shared Brands. If a few Business Units use the same Brand, changes have to be manually replicated to keep them in sync. |

### Einstein

Only with multiple Business Units can you get per-Business-Unit model training and tuning. If you need that, split. Otherwise, stay single for simpler setup.

| Einstein | **Single Business Unit**                                                  | **Multiple Business Units**                                                                                      |
| -------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Pros** | Single configuration that runs the model against the whole database.      | Each Business Unit gets its own independently trained model per feature, tuned to that Business Unit's own data. |
| **Cons** | One shared configuration means no per-team/region/other structure tuning. | More configuration surface to enable model on each Business Unit.                                                |

> **Note: You Should Know**
>
> Einstein Send Time Optimization doesn't train purely on your own data by default, in any Business Unit count. Per [Salesforce's model card](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_model_card_esto.htm\&language=en_US), enabling STO automatically opts you in to its global model. That model trains on contributed data that's anonymised and aggregated at the Business Unit and contact level *before* it reaches any customer's org.
>
> If a hard "our data never touches anyone else's model" requirement is on the table (and you are OK with losing access to pre-trained data), disable the **Global Data Model** toggle.
>
> Engagement Frequency and Engagement Scoring don't need the toggle at all. Per their model cards, each customer's model for those features trains on that customer's data alone.

### Agentforce

Agentforce follows the same logic as the [Data](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#data) area - split when you need a structural (not just permission-based) limit on what an agent can reach.

| Agentforce | **Single Business Unit**                                                                                                      | **Multiple Business Units**                                                                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros**   | Agents can query and act on the entire global context, with record-level access still available to scope their work per user. | Agent visibility is structurally restricted to its Data Space's context (via the `Identify Business Unit` agent action) - a real wall, not just a permission. |
| **Cons**   | Relies on record-level access being configured correctly - no structural backstop.                                            | Any context an agent needs from elsewhere must be explicitly made available in that Business Unit too, adding setup work per agent/topic.                     |

### Web & Mobile SDK

This one might make or break your decision if your use case leans on web or mobile app engagement data - especially real-time personalisation signals.

| Web & Mobile SDK | **Single Business Unit**                                                                                                                                                                                | **Multiple Business Units**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pros**         | All web and app event data lands in one Data Space; can still be team/region-stamped for controlled visibility. Simplifies global communication use cases and management of anonymous/travelling users. | Event data ends up correctly walled per Business Unit once routed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Cons**         | None                                                                                                                                                                                                    | Event data has to be routed to the right Data Space, and anonymous or travelling users can end up fragmented across Data Spaces. If you also want globally managed communication (one Global BU), the same event data has to serve two Data Spaces, each with its own Identity Resolution and data graphs over it. That is a real cost for real-time use cases like [Salesforce Personalization (SP)](https://mateuszdabrowski.pl/sites/faq/salesforce/what-is-the-difference-between-sf-marketing-clouds), which use the real-time version of both. Every event then bills twice, once per real-time data graph. |

Where the event data lands deserves more detail than the other trade-offs. Multi-BU rollouts scoped per country tend to assume that a visitor's real location decides which Data Space their activity ends up in. It doesn't.

There's no native mechanism in MCN that geolocates a person and routes their activity to the matching country's Data Space.

Routing happens in one of two places, and the difference decides how much plumbing a shared global website or app needs.

By default, each website connector's embed code and each app connection's **Tenant Specific Endpoint** is bound to one Business Unit. Whichever connection captured the event owns it.

Events land in **Data Lake Objects (DLOs)** either way, and the alternative is to route them after capture. Data 360 can [add the same DLO to multiple Data Spaces with attribute filters](https://help.salesforce.com/s/articleView?id=data.c360_a_add_filters_to_a_data_object.htm\&type=5) - one snippet, one endpoint, per-country Data Spaces fed by a captured country field.

| Routing                                  | **At capture (default)**                                                                                                   | **At the DLO layer (filters)**                                     |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **What decides the Business Unit**       | Which embed code or app endpoint fired                                                                                     | A country attribute your event schema captures                     |
| **A shared global site/app needs**       | Separate web properties per country, or several embed codes/endpoints in one build plus your own logic picking which fires | One connector and one embed code - filters split events downstream |
| **Where the work sits**                  | Web and app teams, per property, forever                                                                                   | Data Cloud Architect, once, outside the guided Business Unit setup |
| **Anonymous visitor, no country signal** | Owned by whichever snippet loaded                                                                                          | Lands wherever the default filter puts them                        |

Either way, you're building the routing logic yourself - the choice is whether it lives in the front end (snippet and endpoint selection) or in Data 360 (DLO filters).

Neither option geolocates anyone for you.

An anonymous profile becomes known **in place**, not across the wall, and no routing design fixes that. Standard Data 360 identity resolution reconciles an anonymous unified profile into a known one only inside the Data Space where it already lives. Data Spaces don't share data by design - there's no mechanism to reach into a different Data Space and merge a matching anonymous record in from there.

![One person splits into two lanes. On the first visit the person browses anonymously (global site, no country signal), which leads to Data Space A (anonymous profile, all browsing history). On the next visit the person identifies later (checkout with Country B data), which leads to Data Space B (known profile, no history). An amber wall runs down between the two lanes and ends under No merge, ever - the Data Space wall.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-data-space-wall-light.webp)

Diagram: one person browses anonymously into Data Space A, identifies later with Country B data into Data Space B, and the two profiles never merge. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Zdtb5swEMe_iuVt0jY5GU9JaF5UCtk6TeqDtHXqi7WaDDHBKoXINk2zKd99ZxNoolCVqk278gLkw4d9v__ZPv7iazy0CabwwHbXtboWJngfGkdjdAxTR0EhgaeU6GfGlRwilTCkAaIfMxoxNKdpCh568lRECVdAtRAMTCuoR5p8FdFXPfYYD3-VM5iVQpMGrQie6b43eOi4DsELeHowX6mNc5hy3yI4wcO-Nv6Bl5YFBqrfBvrWxUOfwEf0PYaPv3HNBZbvujXwBnuDA2idwae6PfjGifZKBNOdW1E9x4Vk4hx_2tccU-1-Cr4nGUN1WGbkA3NB6wDGGhD8EYwDS2N-p6NeSMWuOgUnqAPAUtYpLQRJmskODMFjvFwuSUksFPlcsvuIeQaY7fbXiDm9viE2cF6O2Aw6bBELTEgS0SzPFld5IdPFU6IjOKxGmqZ5SFMkIUkJynIU5UWmxAIM04ymjYN6DxiK4GsuechTroB-2UjZmnh8Avsgjxf3yOd6_6t-MsnNmv4d0umWjt_K6DhImcLuJnYkYpSw6DIvFJpzlaDxSsLATHX3Ek7kqN3iczy_QTzfbyne55H3pderxKtbjxFPN0Mqtxfg2m4-2pFo9dpGUETEUOkQBOcGMrsZ5BNKOJQ-YvEc-gUtV9_rFDDYkYCXWT7PbsWDzfPZJAupuE8yy2_YMH0jmFNVCPbelmKeUcyrIugH7q1idatRsQ38FQJ7bH9x7Echhzih5joTdLYKAkc0jd7PUQc53gdTVN0cQjlmtj0InGCWpnwmOQStRMGWt9jWCrO7uNl-meruoOmgaV1aPSTVN8Ad5-iKiSnkE7tmAmJsri2fKp-fEG5qV2hX_wpdcLzEhpdrWVBQ1yV3XQzOcqE99KOTslht1OJ1XbfeS-Uz3cmgz_St8SSHHm_1y32j9BHNEqpgVtozquzwu5VN2AScRtok6IQXEJWvnQ9NOW6YTLiOB35vzCmWx7FkapUrlsmUju0uqxmdVjLGXEiF9MJVK33cUp8-6APMLmpqzuOoCT5NNrGtVVSvEFym_6_acHNbc2vMozBXKr_aAFfWMc_NrA7Iax3QHQo3hhS8REgXy-U_)

The result of that split is two disconnected records. An orphaned anonymous profile is stranded in Data Space A with nowhere to go, and a fresh known profile sits in Data Space B with no browsing history behind it. There's no retroactive fix once that happens, because it's the same structural wall that blocks every other cross-Data-Space read.

Get the ingestion boundary right at the source, with country captured in the event schema and filters mapped before traffic starts flowing. Don't rely on a single global default and a plan to reclassify anonymous activity later.

There isn't a later for this one.

### Licensing & Consumption Costs

Cost shouldn't decide the architecture on its own, but you need to take it into account. It might be worth paying for a hard governance or isolation requirement, but not for "we might want another Business Unit someday."

| Licensing | **Single Business Unit**                                                                                                                                                                                               | **Multiple Business Units**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Pros**  | No licensing beyond the two Business Units included with Advanced Edition - no Data Spaces add-on, one Identity Resolution ruleset and one Segmentation/Calculated Insight publish schedule to build, run and monitor. | None. Splitting adds licencing costs - but it can save you from compliance penalties ;)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Cons**  | None                                                                                                                                                                                                                   | Every Business Unit beyond the first two needs **two** add-ons from your Account Executive, always bought as a pair - a MC Next Business Unit SKU and a Data 360 **Data Spaces** SKU, since the two are strictly 1\:1. Credits come on top. Each Business Unit unifies only its own customers, so [Identity Resolution costs](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#data-360-identity-resolution-costs) the same as before - unless more than one Data Space gets the same customer (a local and a [Global Business Unit](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mc-next-global-bu-pattern), for example). Segments and Calculated Insights can cost more. A segment you ran once now runs once per Business Unit. And if your Business Units share a source object (one Contact object split by Data Space filters, for example), each run is billed for [every record in it](https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_aware_features.htm\&type=5), not only for that Business Unit's part. A Calculated Insight is billed for its own Business Unit's records only. The upkeep multiplies too - every Business Unit has its own rulesets and publish schedules to build, run and monitor. |

The credit rates, and how a Profiles licence counts a customer who sits in two Data Spaces, are in [Data 360 Licensing](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-licensing-for-marketing-cloud-next).

> **Note: You Should Know**
>
> Salesforce is working on billing that takes the Data Space filter into account, and a segment in a Business Unit would then count only that Business Unit's records. Until that ships, size every segment on the whole source object.

---

## Governance and Market-Scoped Access

Every Business Unit conversation with Legal eventually asks the same question. Can the data from one region be structurally separated from another? In a single Business Unit, you can **nearly** separate it fully.

Some system-based actions (like segmentation, Calculated Insights, Einstein) can still technically compute across the whole object if a filter is missed, even if the user running them is otherwise scoped to a single region. It's much stronger than the "security by obscurity" of MCE, but it's not a structural wall.

And that **nearly** makes or breaks the decision to split into multiple Business Units (or multiple Data 360 orgs).

### Data 360 Access Policies

Data 360's own governance is more capable than "record-level security" suggests. It's built from **Role-Based Access Control (RBAC)** and **Attribute-Based Access Control (ABAC)** policies, enforced down to **Object-Level Security (OLS)**, **Field-Level Security (FLS)** and **Row-Level Security (RLS)** - RLS being the closest Data 360 equivalent to Salesforce Core's record-level sharing. All of it ships at no extra cost on a standard Data Cloud licence, and none of it needs a second Data Space to work.

OLS/FLS is enforced almost everywhere, and a segment, Calculated Insight or report referencing an object or field you don't have policy access to fails to build or save. RLS is enforced too, wherever the platform is acting *as the requesting user* - a report, a live query, or previewing a Transform or Code Extension during development.

### Where Row-Level Security Stops

Segment creation is where RLS currently doesn't reach. Per Salesforce's own [documentation](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_on_process_definitions_in_datacloud.htm\&type=5), row-level security policies "aren't enforced during segment creation," and "all records within the object are considered when a segment is created" (regardless of the creating or running user's row restrictions).

The same asymmetry applies to Code Extensions and Transforms (RLS is enforced while previewing them, not once they run). By extension, it applies to any Calculated Insight consumed inside a segment too. Segmentation's RLS bypass covers whatever object it queries, CI included.

If you need an EMEA marketer to only ever return EMEA customers from a segment, that constraint currently has to be built into the segment itself (a hard-coded `Region = 'EMEA'` filter, enforced by convention and QA'd on every build). Data 360 governance won't inherit it automatically, however tightly RLS is scoped on the underlying object.

### Operational Discipline vs Structural Wall

That gap is the whole difference between **operational discipline** and a **structural wall**:

- A single Data Space with RLS/ABAC policies plus disciplined segment filters is operational discipline supported by real object/field/row control that takes care of almost everything except segment and Calculated Insight execution. It works, it's cheaper, and it's exactly what most single-region or logically-separated orgs should run on. But a segment can still technically compute across the whole object if a filter is missed.
- Separate Data Spaces (and therefore separate Business Units) are a structural wall with no exceptions. A user - or a system-run process acting on their behalf - cannot touch data outside their Data Space, full stop. But with it come the cost and complexity of multiple Data Spaces, each with its own Identity Resolution ruleset and Segmentation/Calculated Insight publish schedule, plus asset sharing limitations and the operational overhead of managing them.

### Separation Inside One Business Unit

Operational discipline has a real toolkit for brand, business line and channel differences (a B2B and a B2C arm under one company, for example). They can usually be expressed inside a single Business Unit with four levers:

1. **Marketing Workspaces** - separate content by team or initiative, each with its own access-controlled CMS. Relating a Workspace to the Business Unit is a further, one-way choice on top of this - see the callout below.
2. **Brands** - separate visual identity per asset, selected at creation time.
3. **Sender domains and Sender Profiles** - separate sending identities (`updates.brand-a.com` vs `sender.brand-b.com`), achievable on a single Business Unit without any Data Space split.
4. **Roles and Data 360 governance** - RBAC/ABAC and row-level security policies restrict who can see or touch which objects, fields and records, per the mechanics above.

Reporting scopes can follow the same pattern, with Data 360's ABAC and row-level security policies scoping Marketing Performance data per team (RLS is enforced there, unlike in segmentation). CRM Analytics record-level access does the equivalent for any downstream analytics, all without a second Data Space.

I'd reach for a second Business Unit only when these four levers can't express the separation you need, not as a default for "we have two brands."

> **Note: You Should Know**
>
> Relating a Workspace to its Business Unit (Setup > Business Units > \[BU] > Marketing CMS Workspaces) is a separate, one-way step from creating the Workspace, and it cuts both ways at once. It restricts that Workspace's sharing to same-Business-Unit targets only - an unattached Workspace can share to *any* Workspace org-wide, the more permissive default, not the more restrictive one.
>
> But the relation is also the only way to enable dynamic content and merge fields sourced from a data graph or the Unified Individual for that Workspace's emails and landing pages. Skip it because your sharing needs already look satisfied, and you may be silently leaving personalisation unavailable in that Workspace.

### Legal Mandate or Preference

If Legal's requirement is "we'd prefer regions don't mix," a single Data Space with RLS plus disciplined filtering satisfies it. If Legal's requirement is "a US marketer must not be *able* to pull an EMEA record into a segment, mistake or not," a single Business Unit does not satisfy that **as of now**. You need multiple Business Units, or [multiple Data 360 orgs entirely](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mcn-business-unit-decision) for data-centre-level residency requirements.

Get this distinction confirmed in writing, as a mandate or a preference, before you architect around it. It's not a technical question, and guessing wrong here means rebuilding on infrastructure that you can't cleanly walk back (per the constraint above).

Just make sure the legal and leadership teams understand the trade-offs and costs of a multi-Business-Unit rollout before they sign off on it.

> **Note: You Should Know**
>
> Multiple Business Units don't automatically partition every analytics surface, either. A defined list of marketing DLOs includes data from **every** Business Unit until you add per-Business-Unit **DLO Filters** (Setup > Business Units > \[BU] > Business Unit Data Alignment). The platform then appends the `BusinessUnitId`/`DataSpaceId` condition for you.
>
> Campaigns and content stay fully partitioned regardless, and only the reporting-facing DLOs default to unfiltered.
>
> For Marketing Performance this cuts both ways, because a Business Unit's dashboards read whatever its analytics DLOs hold. An unfiltered Business Unit surfaces enterprise-wide numbers - a leak if you expected scoping, and [the documented mechanism](https://help.salesforce.com/s/articleView?id=mktg.configure_dlo_filters_for_bu.htm\&type=5) for cross-Business-Unit analytics if you aggregate on purpose.
>
> Scope each regional Business Unit with its own DLO Filters, and leave a rollup Business Unit aggregated deliberately.

---

## Architecture Patterns for Scaling

Once the single-vs-multiple-Data-Space decision is made, a handful of concrete patterns cover almost every real-world Business Unit rollout.

A naming note before the patterns:

1. **Single BU / Multi BU** describes Business Unit count *inside one Data 360 org*.
2. **Single Org / Multi Org** is reserved strictly for how many Data 360 orgs exist.

Those two are different, and they can mix & match. A Multi BU setup can still be a Single Org setup (for example, multiple separate brands under one company, all in the same data centre). And a Single BU setup can still be a Multi Org setup (for example, one brand with a US org and an EU org for residency compliance).

### Single Data 360 Org Patterns

Everything in this group runs inside one Data 360 org. What varies is only how many Business Units (and therefore how many dedicated Data Spaces) sit inside it.

#### MC Next Single BU

![Left to right: Business Unit points to Data Space, which points to the Data 360 Org.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-single-light.webp)

Diagram: one Business Unit maps to one Data Space in one Data 360 org. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.vZXfT8IwEMf_lebUF9PNjgEbeyARFF9EEpH4ID4MKGxxTLJuKpr97951jEAgwUR0D23u2-v17tMf-4I38CwOPnZgmbYwBXBootFtsztMnbUyhTyVYoM4TJXH-ggqkqw1QD9K2U_GQZgiyyyRKK1Qdol3WccNrdgG76lYd5Stpm7vDocF-X2AV6lyWFKHCSrS3jFHF8UAvDqJnzgohMC0abRFjQmeyzEGtVOMfWJdOXa7gcr9lvWIocwaxujRrCCR5PwjjEMYZ3hB58acrnmKRQ7hokkQIwr1QHu5yQpWiXT0h1YHl3Y4nKPoCMJ8RgyWKpVzIws5MxBdJI1C4Uz5sTKUTMIp5HnOC3YTdYhdrX4EeLb-SnhO1Wk4nV_CI3PkK7kDjW4j6y_8sfwTYq_J7ACyquseAVmn3rJrtRLZ2jrCeSN1PzW7LlhP11cc-bZ1XbGOxC2ySmyr59C8DeMX0DBsIfDNWL8q-kIvXhPyps5IwlmQbr01-txuukRyqj000ZiavUcNPU5psKn3r-vHgZ9iPjRzXOr4L4kncoKTLklK_EmY4Ta6G7VUflzLTqK7tRQn6v-Lec7zbw)

This is the baseline from the [decision tree](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mcn-business-unit-decision), with one Business Unit, one Data Space and one org. Separation - if any is needed at all - comes from Marketing Workspaces and record-level permissions, not from splitting Business Units.

Default to this until a concrete requirement pushes you further down this list.

#### MC Next Multi BU

![Left to right: Business Unit A points to Data Space A, and Business Unit B points to Data Space B. Both Data Spaces point to the Data 360 Org.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-multi-light.webp)

Diagram: Business Units A and B each map to their own Data Space in one Data 360 org. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1ZZRb9owEID_inVbXyYncwgkkAekmo69jFXaVu1h3YOB0EQNAcXOtm7Kf9-dQyoQlZoOWNU82LrL2b777pzLH_gBkcdB4QSe6wtXAIchCpMR-4iuM1lq5Kk1u8pToyM2KTOTMnmFZuSxKmZJahBlWcSo2pCcEO4mjPd04Aiib_Wx0_J8s3Y3OxzWZPgLok6Xwx1N6KAm3U8UhOCQQBSQ8reVUaHoraTBhajPcQ8aF7j3K-8i9EcD1Hzakb5iuG4P97ikVUkRk3ErjNcwK_GCLp0lXXODUV7D2yFBzGirL5TLbVaMwrSujO2D0hgPDzm8QWUoCPQZUbjTJl46ZcqZg_Sy2Kk1nGmVa0fHRbqAqqp4jW-uH8UXHIOfb5-GX9gNB-H4QH4kTpWO97jRhWSf12oWnwjatJTtas4L-i-76OSJik62LLoDAT5T1Z2G2qq4eYRaT9TUBsEh0MaB9Hu9Btq9dISqI-3D3PxAsEsbX134I-9dxzsSt8xrsG06sfshzW_BwvCFwHZ139DqZrJeFWROk1OkN4nZ6XP1F3PbJosX1sQyzWl4sNzQ4jW9HNoMTlSeKIMe0cpZo8cfmXwez3HROakKNU9LTGR_K5pO62j2Pd2Ppi6qbRuzWv-_YPwnpEa2SI181tR0n5Aa-Q-pma4MXqPTx_O9qv4C)

Each new Business Unit gets its own dedicated, never-shared Data Space, and that's the only way to scale Business Units within one org. It's the platform's sole mechanism, and "1\:1 Mapping" is what Multi BU *means* in practice.

Reach for it once you know you need more than one Business Unit for separate teams or brands, and budget your Business Unit entitlement accordingly - there's no cheaper multi-BU variant to fall back on.

#### MC Next Global BU Pattern

Once a Multi BU rollout is on the table, a common ask is to add one more Business Unit, call it Global, and run worldwide campaigns out of it alongside the regional ones. It's a real pattern with a hard ceiling, not a documented feature with its own rules.

There's **no such thing as a Global Business Unit**, technically. No distinct Business Unit type, edition gate, or setup path exists for it - it's an ordinary Business Unit that a team has agreed to use for worldwide campaigns, bound by exactly the same 1\:1 Data Space relationship as every other Business Unit in the org.

**The ceiling**: a Global Business Unit's Data Space is exactly as walled off from every regional Data Space as any other Business Unit's. It cannot assemble a live, unified segment out of every region's underlying customer data. You can use Data Kits to deploy a *copy* of a segment or Calculated Insight into another Data Space, but first that Data Space needs the data itself (the same DLOs [added to it as well](https://help.salesforce.com/s/articleView?id=data.c360_a_add_data_lake_objects_to_a_data_space.htm\&type=5), or a second ingestion).

**The cost**: a Global Business Unit built to *reach* the customers who already live in the regional Data Spaces unifies each of them a second time. Identity Resolution runs (and bills) again for that person, and a second unified profile is stored. On a Profiles licence, that person counts as two billable profiles.

Segments in the Global Data Space bill every record of their source object, like those of any other Data Space. Calculated Insights bill only the records of their own Data Space. A real-time data graph there bills its events a second time (each graph counts on its own).

In ordinary regional splitting, an EMEA Business Unit and an APAC Business Unit with fully distinct customers duplicate no one. Each person is unified and billed once (the [licensing and consumption costs](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#licensing--consumption-costs) above cover what does grow).

![Left to right: Regional Customer Data A points to Data Space A, and Regional Customer Data B points to Data Space B. The Global Data Space sits between them: dashed lines from both regional sources point to it, each labelled same data again, second IR (Identity Resolution) + own segments. Data Space A, the Global Data Space and Data Space B all point to the Data 360 Org.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-global-light.webp)

Diagram: regional data A and B feed their own Data Spaces, and the Global Data Space takes the same data again, with a second Identity Resolution and its own segments. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3ZZtb9owEMe_iuVtb7aEOU8k8IKJ0FJNGqvE1m3SqCYDBqKFgOKwrpvy3XfnkEALUkN5qLq8SHSXs3P_n8_O_aW_aN3QKIcHNSoWqzCq0QYYnRb5CKkTfyGBp5TkKgoSWScX4azPQ-JfQRymzOPBJEiA5SIW4Fqi7CDvXMcFfrFF69-z78p40FwOvrs-Gp1j5G9aN22N3uIDUpTouwGDeRqd0LprgvMP2oxB4vjWx1uF1iFAU_cRzP3CUhd4umi5tltz22B9BcEVB-a4xFGTWGBwKZA9FfZDJrHgU9mjbxuIMMRpPsMcXTGGVedhL2otYCdPRUyw0giKVQm11QVWG1JwNfoanC5D4K-Qxa1MxFRfBBrRAWIo9MyjEckjqUsRByOapqlWUPRLUvTY_4DRPwrGoXywFquHKEbjzLVatZxiYe1Lsc-l2CCocH2a84E4Uu0N5bgkNMMx96F21rTPHSenVlhHobY82FbwjoTOL1tv-23bJyq44-zSWfxQwTnsIAXXrvrWquAKax9qA3WK6ejdDs6qMnKpBGYL1zLOTeNA4PgYuqG1E27VPq3QGZaXoWPr6IwaU-hstoGuSF_yqVByifpOL5ICZA_J-y55Q2Y3EZFC9aky11b8PVCbnWmr7qZNw5Qhk284IIH29b5av5xa07KfudrQyJUuG9bKhyD6SVX-FmPQ1RV937Llms9ijMeHHgfjSXKnH8x-hesxoRipEMUhwtvWHgAiXuLLhqLe4dGEJ5ASjhzkfmj4o6EYwqAmumI-DBYA31uTY-4ixy8hx39SOdY-q9OfJXBo3NMzPrkehoPfwXuP2PDui-rhcROZyyPD89LrQrG9zwIms_kzk-uUlru5szbLNfvFbSFymmqt7iBm_Agxp9177g5q_EeoWW3P4-q5TtN_)

What a Global Business Unit realistically does, given the query ceiling above:

1. **Runs campaigns off its own, separately-ingested global data** - a worldwide newsletter list, B2B or employee audiences, anything that was never region-partitioned to begin with. This is parallel data with global scope by design, not an aggregation of the regional Data Spaces, and critically, it isn't the same records already sitting in a regional Data Space - which is what keeps this option free of the duplication tax above.
2. **Distributes shared content to regional Business Units - but only as Common Assets copies.** There's no full cross-Business-Unit content sharing: any Business Unit can post an asset to the shared Common Assets library and every other Business Unit can pull a copy, with merge fields flattened to placeholders that need re-resolving before publish, and no way to restrict the library to specific Business Units once enabled. Workable as a central template library, but not as a live, governed content distribution.
3. **Captures enterprise-level Marketing Performance** - a reporting rollup, not campaign execution. This one doesn't even need duplicated data: analytics DLOs include every Business Unit's data unless filtered, so a rollup Business Unit gets cross-Business-Unit dashboards by [aggregating its DLO Filters](https://help.salesforce.com/s/articleView?id=mktg.configure_dlo_filters_for_bu.htm\&type=5) on purpose.
4. **Hides global campaign work from regional users.** Business Unit membership gates access - [only members of a Business Unit can use its segments, flows, personalisation and Marketing Performance](https://help.salesforce.com/s/articleView?id=mktg.bu_add_users_to_business_units.htm\&type=5) - so a Global Business Unit doubles as a clean visibility boundary around global campaigns and content until they're distributed.

If the requirement is one unified send or segment reaching every region's existing customers, a Global Business Unit *can* be built to cover everyone. But budget it as a second Identity Resolution, a second set of unified profiles and its own segments for whatever population it mirrors, on top of what's already being processed regionally. Compare that against the alternatives before committing.

A single-Data-Space architecture with no Business Unit split at all reaches everyone natively with zero duplication. And for a true multi-*org* federation need (see the residency discussion below), **Data 360-to-Data 360 Data Sharing** is a zero-copy mechanism built for exactly this. It shares computed results between separate Data 360 orgs without duplicating the underlying records.

#### MC Next Global BU Workaround

If what "Global" needs is closer to *one send, copy varied by market* than a true unified segment, there's a fifth option that doesn't touch Data 360 at all. It shipped with Summer '26, one release after Business Units themselves went GA in Spring '26.

This option starts with **Actionable Lists**, built via the **List Flow** entry point inside Audience Flow. They send to a static list of Leads or Contacts imported straight from a CSV, with no Data 360 sync, no Identity Resolution wait and no Data Graph dependency.

Salesforce positions them against the old route, where reaching a newly-imported audience meant waiting for Data 360 synchronisation, then Identity Resolution, then Data Graph updates, before a send could go out - often a real delay and cost. An Actionable List is usable the moment its CSV import finishes.

A new native reference-data store, **Marketing Objects**, fills the personalisation gap this leaves behind. It's CSV-imported, it isn't a Data 360 object, and you read it with AMPscript's `Lookup()` function.

A List Flow send doesn't evaluate Data Graph merge fields at all. It shows their configured default values instead, even for a recipient with real Data Graph data available. Content Variables, populated from the Actionable List Member's own imported fields, are the intended substitute, and that's exactly where a Marketing Object plugs in.

Import CampaignCode, Locale and SegmentCode as columns on the Actionable List's CSV, and expose them as Content Variables. Then `Lookup()` against a Marketing Object for the locale-specific headline, CTA or promotional copy.

The result is a true batch-and-blast build (one audience, one flow, market-varied copy) with zero Identity Resolution, Segmentation or Calculated Insight involvement anywhere in it.

Both features are young enough that the best hands-on documentation is a practitioner's, not Salesforce's. I'd read Nobuyuki Watanabe's SFMC Tips walkthroughs of [Actionable List Flows](https://medium.com/@marketingcloudtips/marketing-cloud-next-actionable-list-flows-42b6a0fcc277) and [Marketing Objects](https://medium.com/@marketingcloudtips/marketing-cloud-next-how-to-configure-marketing-objects-ec7213fda266) in full before building this pattern.

> **Note: You Should Know**
>
> An AMPscript `Lookup()` that finds no matching Marketing Object row doesn't send with blank values, and doesn't fail loudly either. The message enters **Retry** status and keeps retrying until a matching row exists.
>
> A single bad reference row (an `en-US` vs `en_US` locale mismatch is enough) silently stalls that part of the send. Validate value formats before import, because fixing them after means deleting the whole Marketing Object and re-importing it.

![Two routes from CSV Import to Send. The blue route: CSV Import points to Actionable List (Lead or Contact), which points to List Flow, which points to Send. Marketing Object (reference data) points to List Flow with a dashed line labelled AMPscript Lookup. The orange Data 360 route, the one the workaround goes around, in dashed lines: CSV Import points to Data 360 Sync, which points to Identity Resolution, then Data Graph, then Segment Flow, which points to Send.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-global-workaround-light.webp)

Diagram: a CSV import feeds an Actionable List and List Flow straight to the send, skipping the Data 360 sync, Identity Resolution, Data Graph and Segment Flow route. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zZdbb9owFMe_iuVtL1NguZGEPHQabFSVYJt6WR_WajKJU6yGBNkJXTfx3XfsBApKJFIV1vAQ5Fty_r9zfHz8Fy-xb2iYwB82upbe1bGGT6AxGaKvYDoa5AJ4CoGuEpYJH53G6ZTEaHCFrlN-T8CRSQhLpPWEBzOWAdacU-gqqU4k-rWkU_nxIfZ_FiYEYlmu3fWUhhdy4m_s26au4UfsmzZYK2TnAxjcNzU8w75rQucfGNR1mEXk6EA-utj3NHiJfEbw8jfGZ9ca9qHnfKd1Da_q9uAd3-SqGadyciOmNziCsLjBH04kxVguv4S1w4sf6Gy-SHmGyy-P1A9aI_iWq-H30OnqEvI7qfpRZHTeyZmGOkArpp2iR0OCJKIjKGcRXq1WWoGLxHtomV5By7CcLVym4bw6rkBuzCCrEJMZK03INKZozMRBsWl4uv7KmJIQpRwNCytqv2I_490aXjLBpixmGdAuGjHd8lQcNfSUrZzSJk9FcfpQcZP0DRrByFHiGpLnHlp2AUu3WwaL0yDlYQWXqgQySH6oPGeOE9ZgKuXyGFdmHT-qBd3k-n352tG9liVsOicsrnjqopB0-JgWj0mwh1XPcg6RrUfOwOr11qw2rRdl6xxK0XlH9laIyeoJWY6OLgqFhb-GxhfTOBA6xhuCM22vZeBYErIlC3NSjbSzEKpg2FnonIo0zlWFeAx64V1DeuDDltGTzV9l2Vgfd6ecLGZHwSaihtheeGIfAZug6jYoapKbGtg5uA8KLTbW0Mo7U3fMknusSFi6DheLzdWjKPVVaeyrv05Mo2znQqLK2-0ZWbqQExTNRD4UM9d2--7oiRnMeCsHT5TzJiSZkQzMkSuDdb-6plCZ6T_JLk5CloMLvS0pZmMpFTunaQbpckeLKgBfTYvVWEvFzhot5bH_amrsxmpUIflcz6zj8KhiNPwRxj0ktYzV_VfllZBJUQFckDsu5I00igQFw4y1OZebe9Lkuwg4W2RonKb3-aLcwFaxgR3YwADsdoOs94J9ydndbHdjlrXM_w6AJ2YbXU5jXTU21wSDKjVaoMttrKticY0qVQK0QJXXWFXF4ro0FLVDVb95DLY3uW7pul2t_gE)

An Actionable List and a Marketing Object never touch the orange lane at all. That's the entire saving - a route around Data 360, not a faster version of it.

For simple batch & blast use cases, that approach can save you the whole Global BU licence and operational overhead. But it's not a free replacement for the full Agentforce Marketing capabilities that actually need Data 360.

Consider these before committing to this pattern:

1. Content can't be driven by live Data Graph or behavioural personalisation, only defaults and whatever a Marketing Object can look up.
2. Everything stays CSV-fed as of Summer '26. An Actionable List's membership can at least be managed manually or by rule-based add/remove afterwards, but Marketing Objects allow no API sync and no record edits at all (correcting a bad row means deleting the whole object and re-importing). It's a manual-maintenance pattern, not a live-updating one.
3. **Consent is not part of what this pattern skips.** The skip covers the audience and the content: who to send to (no Identity Resolution or Segmentation wait) and what to say (no Data Graph). The send itself still checks consent - every recipient needs a Consent record in Data 360, resolved per contact point, and a list member without one doesn't get sent to, list membership notwithstanding. In other words, the pattern routes around Data 360 for targeting, not for permission. If a person's consent record lives only in a regional Business Unit's Data Space, revisit the [consent trade-off](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#consent) before assuming an Actionable List send will reach them.

### Multiple Data 360 Org Patterns

This is the only group where the org boundary itself multiplies. It's also the only lever that changes the physical or legal footprint of your data, not just its logical partitioning.

#### Multi-Org Expansion

![Two frames side by side. Data 360 Org 1 - Single BU holds Business Unit A, which points to Data Space A. Data 360 Org 2 - Multi BU holds Business Unit B, which points to Data Space B, and Business Unit C, which points to Data Space C.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-multi-org-light.webp)

Diagram: Data 360 Org 1 runs a single Business Unit, and Data 360 Org 2 runs Business Units B and C, each with its own Data Space. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3Zddb9owFIb_imc2qZscli9IygUSSdvdjE0aq3ax9sJAWqKGgJykLZ3473tPDCwVbZVuQ6jNhR2b45xzHr8nMb_4Ne9Ygkt03Go6ZtPkgncx6IfsC0JnQZGBZ5ax0zTOsw7rF0keG9gldnwL2WSUqCiDl2o0iXNQLVSEqRXUPpFfZ_SJfIe881NHMFOX1mrxeiMFn5PNLe_YruAL6hBmRnM3NPAFn6Bv2Zi94x2T_KSFTAbxHdzkqoCXYzjgw6KHh40zahOLnyNHekhAzQUcqsuhPLCstmCWbVHjCYbs_few_4bfG57rHXonGP0AoWYLQeRqdhUdyWwilYLmOzzVETdhYAvcoENYCbn4rjdZMqdtMqJlMYMNwCOJWHAK2xNYtwX_ADvPJOgU1LVUB4aRg7sxV9hXtaBwAMPawFguxQae_Tg839-m53p2fXpBSY_aYRGW99Qm5DJx9o_TBs5Siv-JppbL9jvjD1JXE_XNqh5NsyTadjVQjM0qGaTil5n4OqKGdeQ54eGayWakmeAZX2nVREVkXKu4z_iowGdjakzp45NDYGf8Y5dXud2rYNZbwWmclNeKnVdl944oLLI8mhpFLJiBQk4iQ88IlqHojSxS8QUHPf5mXcdrkrrkapC0fPdfUDrl9Yi8_g4lDYcyi7YQltIbzOUo2j0_XXpP8XOoPF6BFIPdoLQrUqyL8mVqcecA9av_KYAtp_0qtBjuXot1Ub5MLe4cYLI5Kq7O583PcXrFSyiOaeIQuznm6o_5fKbInDpjOMuhhnvHX_2dqhrlszlZlGxTah4kCIu39GO33Mq-TCcyR0S0crSex9-bdByNsahHU0qO4wIb6j_4wk_sZyQW1Eks2GdilR1znpFYWCexcM-JnS-XvwE)

Separate Business Units in entirely separate Data 360 orgs is the only pattern that satisfies a data-residency mandate (US vs EU, for instance). A Data Space wall inside a single org is still the same org, running on the same infrastructure footprint.

Reserve it for complete infrastructure isolation.

The diagram above deliberately shows Org 1 running Single BU and Org 2 running Multi BU. **Multi-Org is an additional, independent layer on top of the Single-BU/Multi-BU decision, not a replacement for it.**

Splitting into multiple Data 360 orgs doesn't force every org to carry the same Business Unit topology. A US org and an EU org can land on different answers to "how many Business Units do we need here" entirely on their own merits, exactly as covered in the [Single Data 360 Org patterns](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#single-data-360-org-patterns) above.

> **Note: You Should Know**
>
> Data Cloud One is **not the residency tool**. It's the opposite of that actually.
>
> It's Data 360's multi-org *consolidation* pattern. One "home org" hosts the actual Data 360 instance, and other Salesforce orgs connect as "companion orgs," accessing shared Data Spaces without provisioning their own Data 360. Salesforce positions it as the *default* for multi-org enterprises specifically to avoid running separate Data 360 instances - the opposite of what a residency requirement needs.
>
> Salesforce's own architecture guidance says to use separate Data 360 orgs only "if compliance, residency, or organizational autonomy strictly require it," and names European-vs-US separation as an example. The same guidance confirms why Data Cloud One falls short of that bar, even though data storage stays in the home org's region. Connecting a companion org still causes *data processing* to happen wherever that companion org's users are, and that's exactly the exposure a hard residency requirement exists to prevent.
>
> If US-vs-EU residency is a real requirement, the answer is the Multi-Org Expansion pattern, not Data Cloud One.
>
> Going Multi-Org for residency doesn't mean giving up a federated view, either. **Data 360-to-Data 360 Data Sharing** (zero-copy) is Salesforce's documented mechanism for sharing specific objects between separate Data 360 orgs, typically computed Calculated Insights rather than raw customer records. Its own examples are a retailer with separate EU and US Data 360 orgs sharing insights back to US headquarters, and a "federated executive dashboard" pattern where each regional org shares aggregated Calculated Insights with a dedicated Executive org.
>
> When the split happened at the org level rather than the Business Unit level, this is the native alternative to both a duplicating Global Business Unit and an external BI tool.
>
> ![Two frames side by side. Data Cloud One - consolidation holds Companion Org A and Companion Org B, each linked to the Home Org, which runs Data 360, by a dashed line with arrows at both ends. Data 360-to-Data 360 Sharing - federation holds Data 360 Org 1, which points to Data 360 Org 2 with a thick line labelled zero-copy CI (Calculated Insight) share.](https://mateuszdabrowski.pl/img/article/article-image-mcn-bu-multi-org-sharing-light.webp)
>
> Diagram: Data Cloud One connects companion orgs A and B to one home Data 360 org, and Data 360-to-Data 360 Sharing passes zero-copy Calculated Insights between separate orgs. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.5Zdbb5swFMe_iudu0jZBZgMhlIdOTdpsk9JVWjvtYe0DCaRBJRAZ6JZM-e77Hy4RXXpJ1lZTtUjBYI7tc37nYvOLX3FXatxDw2XLFC3BNb6Hh6Me-wzVWTdPwTNN2dc4zFKXETzWi5LcZ8dxwICq7DJtoWeJXt-zk4mniKlWGOap0STMQDxXAboq4EfkldraD6RXj7vfS-38UVKNrX2s8RmJ_OSuYWl8Tg0sSKnvB3ct4Wh8gk5HoHfBXUHLxLkXnYQLrJKpHIscYn4-SqazfUxHbRftJJnS7JGki8HPgYMm7dJlDAXUxdB7LaWtMWlIunQ0BlDOG8h_wfudjtXZ7fTx9A0wW20olankMjjwUkBQSA-Xx6UFLQgYGm7QQM2Iljgt46FJVWfwXZpEoV9Gksb7GGFr_C1kO4J8RIpdeeq1rmdwkz5TCAM1J5UASK4ALZdaxdPwb-VpWc46UDhxU6CJuiB2aAxCaP47hLdEIYCOAz9Qj0azDqH1ItOgWkIt8NVQpV1GqW2VTA0hRJMVjHMK25xSp52-3TXb7ZrS6qmkhDmOadREBSS8UTU446mHnWacoIzJM_5ujzch9mCXFwMSQx1m-xWZHdmTh4aswHWa4F4RgHmaBVM9DzWmI7GjQC97NJZ6caqngQrHHOj4iyqvmxS791A0LPHcMXafGGNVv-6iKE27jGHhNDE61nYYzeJ3S87-HcZRjlPPVKfeNYwfYRgRrPn1i9_D-Gl8-GfFuHF6a4tJNX4VpuEwjMKMClXxEAU3-qoqlXf5qm3cUDgMIbZzlTzomL3d2lWrp6dy1ariUsDLx3RYDRH7VwOisSHE6wH_rCgaT0wxWgVideBtDcL4khdgTCFwKlydG-vtbpYoGkCNPkwy2HHtRFkVoqZUlsxIpEAc0-WW3b44VlcfUJAqxnvZBCI-HUaZYLrNBkyXFm4H-NtswWk_5i9Jfq8IhSMvnngZrKElR3U_vjViP6DTzz51Kc8PcwSEoMHv8d5hFl9P1MjYik73P6Njbkynqnj3wKlSejs45kMsdGjwoPjeKIqGH5It-LZzBTFPxuM0gC6yVuG0TtJFoBJ9lMzmrPeJ0fE0qFLTLFPTRmqC_Xkj486Xy98)

---

## Sum Up

1. MCN Business Units have no MCE-style hierarchy and no per-BU login context. Users see everything they have access to at once, and the main risk is a misclick, not a data leak. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mcn-vs-mce-business-units)
2. A Business Unit can't be deleted, only deactivated (permanently), and its Data Space stays unusable by anything else. Get the architecture right before you create anything. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#decision-you-cant-undo)
3. Splitting Data Spaces buys structural data separation at the cost of shared segmentation, Flows, content and unified reporting. Don't split by default. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mcn-business-unit-trade-offs)
4. Every Business Unit past the first two needs two add-ons from your Account Executive, always as a pair (MC Next Business Units and Data 360 Data Spaces, up to 150 per org). Identity Resolution credits stay the same, but Segmentation credits can grow where Business Units share a source object. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#licensing--consumption-costs)
5. Data 360's RBAC/ABAC governance restricts object, field and row-level access within a single Data Space. But row-level security isn't enforced during segment creation (as of current documentation), and a segment still needs a manual region filter regardless of Business Unit count. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#governance-and-market-scoped-access)
6. Brand, business line and channel separation usually doesn't need a second Business Unit (Marketing Workspaces, Brands, separate sender domains and Data 360 governance cover it inside one). Relating a Workspace to its Business Unit is one-way, locks sharing to same-BU targets, and is the only way to get data-graph personalisation in that Workspace. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#governance-and-market-scoped-access)
7. Consent doesn't follow Business Unit boundaries. A person duplicated across Business Units has independent consent records in each Data Space, and no documented sync propagates a regional opt-out into the other copies. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#consent)
8. Web and app events aren't geo-routed, and an anonymous profile only ever becomes known inside the Data Space it landed in. Set ingestion boundaries (the capturing connector or endpoint, or DLO attribute filters) before traffic flows - there's no retroactive fix for a fragmented profile. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#web--mobile-sdk)
9. An authenticated domain serves all Business Units or exactly one. Per-BU sending identities mean per-BU (sub)domains, each with its own SPF/DKIM to maintain, and a shared domain shares its reputation with every Business Unit. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#domains)
10. Sending IPs are managed at the org level regardless of Business Unit architecture. Deliverability separation comes from domain authentication and list hygiene, not from splitting Business Units. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#sending-ip)
11. A "Global" Business Unit is an ordinary Business Unit with a naming convention. It can't read other Data Spaces live, and covering every region's existing customers means a second Identity Resolution and unified profile for each of them. Its duplication-free jobs are separately-ingested global audiences, Common Assets distribution, DLO-filter-aggregated enterprise reporting, and hiding global campaign work from regional users. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mc-next-global-bu-pattern)
12. For a global batch-and-blast send that only needs copy varied by market, Actionable Lists (List Flow) plus Marketing Objects skip Data 360 for targeting and personalisation (no Identity Resolution, no Segmentation, no duplication tax). They don't skip it for permission, and consent records are still checked at send. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#mc-next-global-bu-workaround)
13. Data Cloud One consolidates multiple Salesforce orgs onto one shared Data 360, the opposite of a residency-splitting tool. For a real US-vs-EU requirement, use separate Data 360 orgs, with Data 360-to-Data 360 Data Sharing as the native, zero-copy way to keep a federated rollup across them. [🔗](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#multi-org-expansion)
