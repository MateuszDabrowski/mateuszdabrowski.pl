# MC Next IP Warming & Deliverability

> Marketing Cloud Next automates IP-warming, but not your deliverability work. Here's what's automatic, what isn't, and where to watch.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-09  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Deliverability Next

**Marketing Cloud Next (MCN) automates IP-warming, but the looming terror of deliverability still stays.**

Every email marketer knows the IP warming drill: prepare an engaged database, craft perfectly engaging content, plan a volume ramp, throttle your own sends day by day, and hope the inbox service providers (ISPs) are pleased with your efforts. Get the ramp wrong and you spend months rebuilding a reputation to get your emails delivered.

On MC Next, that ritual is (partially) gone. For two reasons. Firstly, Shared IP is the default for most users (and the only option until the Spring '26 release). Secondly, once your sending volume qualifies for Dedicated IP Address(es), Salesforce assigns, warms, and reclaims IPs automatically based on that volume. On this default path, you don't request a dedicated IP, you don't build a ramp schedule, and you don't throttle sends to protect a fresh IP's reputation - the platform does it automatically in the background. You can still ask for dedicated IPs early, but then part of the ritual comes back (more on that [below](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#requesting-a-dedicated-ip-early)).

> **Note: You Should Know**
>
> Automated IP warming is unique to Marketing Cloud Next. On Marketing Cloud Engagement (formerly Salesforce Marketing Cloud) and Marketing Cloud Account Engagement (formerly Pardot), you still [purchase a dedicated IP](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/features-on-demand/#deliverability-features) explicitly and warm it manually, the old-fashioned way.

What this doesn't remove is the rest of deliverability. Domain reputation, list hygiene, content quality, and bounce monitoring are still entirely on you - and matter even more now, with ISPs enforcing stricter bounce and complaint limits and increasingly looking at domain reputation over IP reputation. The rest of this article covers what MC Next handles for you, what still needs your attention, and where to watch for trouble.

---

## How Automated IP Warming Actually Works

Let's look at the mechanics you're no longer configuring yourself. MCN's IP management runs on volume-based thresholds, a gradual routing-based ramp, and a "downgrade" path that automatically removes dedicated IPs as volume decreases.

Here is the whole cycle at once. The sections below go through each step and its numbers.

![Flowchart titled Marketing Cloud Next: Automated IP Warming, in two zones, Shared IPs and Dedicated IPs, with the ways back drawn dashed. All accounts start at one question: were dedicated IPs requested early? If not, the account starts on the Transactional and Promotional shared pools. A bounce rate around 5% or higher moves it to the Gray Pool, also in the shared zone, and it comes back when the bounce rate recovers. More than 5M emails in the last 30 days, counted across the account, starts a 30-day transition, drawn between the zones, when sends go out through shared and dedicated IPs at once. An early request leads either to the same 30-day transition or, when immediate or customer-managed, straight to dedicated IPs. After about 30 days each lane has one dedicated IP. Per lane, more than 2M sends per IP in 1 day adds more dedicated IPs, up to 32 per account, and a 45-day average below the threshold takes them away again. With one dedicated IP left, volume below about 5M a month for 90 days returns that lane to the shared pools.](https://mateuszdabrowski.pl/img/article/article-image-mcn-ip-warming-lifecycle-light.webp)

Diagram: how Marketing Cloud Next moves each lane from the shared pools to dedicated IPs and back, with the volume and bounce thresholds behind each move. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1ZnpbttGEIBfZbtpADdYGjxFSj8c-IiDAHYatEados6PtbiyiFCksEvZcQrnfx-kL9Yn6czyEGlSMp04smMDkrg8duab2Tm4f9NLOrIY5fBFrW3H3DYpoztwoJ05AypkP04XIXkLeozI7iJLZyB7SN68I6dczhAb07KX7sFKnMfIvNTlNc66T0d_5XOrKZci1KZjDUMyOscrP4FUtsnoNR05rgmCKhy9oiNvaDM6hbOeDaOf6cjE-ZIFj3-PPsN0mVzAbK9gomIOeOKFBA9l9DxdgMfDDynG6SVY4gPojY_dw48JCCEvzvmWZQ0YsWwLP3xGgEjwC9z0G5x_5rv-0D-Eo1OQYNsDsTKZfhQHHOfCWUY0ybXYRgUY_IAvEDTGKU7QubRQQA9BHcLZAaMvYNw3ETwKccnllmFkgNuYS7CtvMbpAYjnBxqI7TL6Hi4USUhvbm5YTjQUYTRGy_SC6rtBB1TbHtwFtZoG7ZxKfDYPwxxqzKOZ6z0K1oNSrO9AVmUQJJdED-P06kSg53OMqDW2nq2fYmnRSrZW4Gq2XoHWNk3zNqBn1oHv7A9LHNVRjqOu524cEz4egydnimjByFRoK-jnHOq_Qn8_13-g9X-Owl-rTMyMRcSIAUs0FkY-wojiiTKUkNEE9QRAp5LPCwXomMfjrStiEFtbbMY_HUGE3UcZQB1GRRxHcxWp3E9uluAEl_F1E9yBGEcKY2MbG4DpwGaZwRpuh4M9x_NKbtVRm1vDP4jE7KfwSIv4ssRn7VuvbKvpPg-Dz9we2OQFuWoDdNYArCJYjeC7KszeBugEQQfAwFzDz9F_K5chrLZAL7agzvJEgrqY5tKEgzcmIQGZZmlxnMtM5pDW1Ibc0uxHldGfmpmnxFzkh7WQPdP9WsgHu-6rpZNWR-shvwaZiK7CfgyGGTpFlOVLu5e7er69EXd1TCMElksBWemj6LpVPiM8I2leHzwh3q3s3peuPxxshO6viagxhKJwLiSJeSKeot82a6SSbVHG9Fr-m8J6DDI1uCpGFnOSpcSxNeKiCPhxKJ-Li6iKDUWHtQ3P-0g1Osc0oQ2pGpWy5pqnUvcW8GWcpxk0H40Wpqww6pdl6Ryv0VZI8KPF3UZJf8ZTO9rmxzyZ8gxkwvvG5Ti0qEmoF9wuDkkeRguFZqoWZZL21qdL0A59qoS_WYUYPdKdmbZ8GKE6EAjzEpsXLpn75du08DF36WMA5EOj5HPMb-Iio4tp1sDSSC6dl24ejt2G86dQnXRY62bD0cVu8_ZWoupGzegfWh6ISr4zyEtnz8VJaiMDsF3TKG_Tqwe2Sj0nbdpfeyDwrUExYrtuNVJBqd4G9AxIXSuzzaQoJesXxWLySC5qYn5JJxMlsiKN5c2_YesJm963p3kQCQYl__3zL_niPV_lfytKwPK1Sl-ka1gd9MP-XZG-hPMBcek94d7FtqCk7gn3Mo0Xs290146EszKyPlrSMXXj3uSnq6FsyhPiHRMx41GszpIogSEBtabKiGMSCJ2KnSV8LFOl9JllibQmYV1xOVtW1XdyXcmrg-1jxsdOtE475-xOMiwmIRhWENfzyl_29YO1CkA7bBYl-BMPm8CvBfBd0e6MyA6xj4kSSQi-iRV60QuFOsitXOrdxfLyZWpf1h0E7-GSy0ufYkjt4u56uljiEEr5hThLzgX0bXrZZ1Mp1DSNw6_GPjS_2cX7JbKN-Pjd0FtwjzCmgv9qqGfJF4i6nMzSJJueJZNUkuG6SFErzoLcfoFTVmLFgGsHy4gSzSAAR8Aw39Zj7Z2-Whse5JXcYOjV23Cs-Kb42LwNd6yqDZ9G2a4UvGrGJxz_ab3VflPOT1J5lowXClaCkMaMJ-BYYdlgVza5pfE9Guxl45hFWSzM9arabrElUVPUcc18n6b9Tnz55qBj3656v11uLBzivfXtkXu8JciX5fuqSb-lltVLLc_uUMsZrFZrxcZjcxcA1QoeTq0PNzf_Aw)

### Shared IP Pool

All Marketing Cloud Next accounts start on a shared pool of multiple IPs. The pool is shared across multiple accounts, and the platform automatically rotates your sends across the pool to balance load and protect reputation. You don't see the individual IPs in the pool, and you don't control which one is used for a given send.

### Transactional vs Promotional IPs

However, MCN doesn't pool all outbound mail together. Shared sending is split into two separate lanes - Transactional and Promotional. Each has its own separate pool of Shared IPs, and later its own dedicated IPs, warmed separately. MCN picks the lane from the message purpose you set on each email, so the From domain or brand plays no part in it.

The volume that moves you to dedicated IPs is counted across the whole account, though, not per lane. Once you qualify, the standard allocation gives each lane its own dedicated IP. So an account sending 4M promotional and 1.5M transactional emails a month moves both lanes. You can check your current state in **Setup > Unified Messaging > Email > Settings > Sending IP Addresses** screen - on a fully shared account this currently just reads as a single "General" line.

### Shared-to-Dedicated Migration Triggers

Migration to dedicated IPs is volume-driven, counted across the whole account, and sequential as volume keeps growing:

| Milestone           | Threshold                                   | What Happens                                                                                                                                |
| ------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| First dedicated IPs | More than 5M emails in the last **30 days** | Salesforce begins migrating both marketing and transactional IPs from shared to dedicated, one IP per lane, on a gradual 30-day transition. |
| Additional IPs      | More than 2M sends per IP in **1 day**      | Salesforce adds IPs to the lane, up to a cap of 32 dedicated IPs per account.                                                               |

These numbers are guidelines: migration typically starts around them. The 2M/day is the limit per one dedicated IP. It doesn't start the move off the shared pool, only the 5M in 30 days does. Once you're on dedicated IPs, though, it decides when Salesforce adds another one.

### Requesting a Dedicated IP Early

Can you start straight on a dedicated IP? For a long time there was no official way to do it. Since Salesforce published its [Dedicated IP Provisioning](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dedicated_ip_provisioning.htm\&type=5) guide, there is a Salesforce-sanctioned one, with three paths, all requested through your Account Executive:

| Path                        | What Happens                                                                                                                                                        | IP Warming                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Early, 30-day transition    | Dedicated IPs before you cross the volume threshold, on the same gradual ramp as the default path.                                                                  | Automatic, as long as you keep your sends consistent during the 30 days.                        |
| Early, immediate transition | All mail goes through the dedicated IPs from day one. Salesforce still monitors your volume and adds IPs as it grows.                                               | Yours. You acknowledge the risks and follow your own warmup plan.                               |
| Customer-managed            | Dedicated IPs from day one, meant only for customers required to use their own. Salesforce doesn't monitor your volume, so you request any additional IPs yourself. | Yours, for IPs and domains alike. MCN doesn't fix reputation problems caused by uneven traffic. |

Whichever path you pick, the request needs a fully implemented org and at least one authenticated sending domain with validated DNS, and any missing value in it only delays provisioning. Once Salesforce has a complete request, provisioning typically takes 5-10 business days ([requirements](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dedicated_ip_ref.htm\&type=5)). You get the standard allocation of two IPs, one promotional and one transactional, the same as on the [default path](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#shared-to-dedicated-migration-triggers).

I'd ask for the early 30-day transition only when your volume plan needs dedicated IPs before you reach 5M emails/month, and I'd go for an immediate or customer-managed transition only when a contract or security policy forces it. Both hand the IP warming back to you, which is exactly the work MCN otherwise takes off your plate.

### Automatic Warming Window

**A single campaign send can be split across multiple IPs at once.**

When migration begins, Salesforce automatically plans and executes the warming - a 30-day ramp (that can run longer, depending on your sending pattern) - by gradually shifting a growing percentage of volume from the shared pool onto the new dedicated IP. You don't control the curve, and you don't need to: if your sending volume temporarily exceeds what the ramp allows on a given day, the excess is simply routed back through the shared pool rather than overloading the new IP.

What you do control is consistency. Salesforce asks you to keep your sends steady during the transition, because uneven volume means the new IPs don't warm up enough to carry your daily volume once the shared pool drops off. You can follow the ramp on the **Sending IP Addresses** screen: the IP Management Type reads `Transition`, the new dedicated IP shows `In Progress` next to the shared row that's still `Active`, and when the transition ends, typically after 30 days, the shared row drops off and the dedicated IP turns `Active`. An immediate transition goes straight to `Dedicated`, with no shared row at all.

The practical consequence is worth internalising before you go looking for it in your logs: during the warming window, the same campaign can be delivered to part of its audience via the dedicated IP and the rest via the shared pool, at the same time. If you're inspecting message headers or bounce data from a single send during this period and see two different sending IPs, that's the ramp working as intended, not a routing bug.

### Fallback from Dedicated to Shared

Dedicated IPs aren't permanent once assigned. If you have more than one dedicated IP, Salesforce evaluates a **45-day lookback average** of sending volume against the same threshold used for migration. If the average drops below it, dedicated IPs are reclaimed and the traffic is routed to the rest of your IPs.

If you have just one dedicated IP (be it by design or as a result of reclamation), Salesforce checks whether volume stays below the \~5M/month guideline for **90 days**. If it does, that final dedicated IP is reclaimed too and the lane fully reverts to the shared pool. Reclaimed IPs go through a cooldown period before being reused. You have no guarantee of getting the same IP back, and if you later exceed the threshold again, a new dedicated IP is assigned and warmed from scratch.

> **Note: You Should Know**
>
> Salesforce confirmed that, as of October 2026, it isn't reclaiming dedicated IPs automatically, even from accounts that aren't actively using them. The 45 and 90 days above don't currently apply. When reclamation comes back, the windows may change too. If your volume drops for a longer time, keep an eye on the **Sending IP Addresses** screen.
>
> If you want to move back to Shared IP on purpose - contact your Account Executive.

### The Gray Pool Safety Net

Reclamation protects dedicated IPs from being under-used. A separate mechanism, the **Gray Pool**, protects everyone else on the shared pool from a single bad sender. Shared-IP accounts with a bounce rate around **5%** or higher are temporarily moved into this isolated pool - separate from both the normal shared pool and any dedicated IPs - and stay there until their bounce rate recovers.

The Gray Pool exists so that one account's list-hygiene problem doesn't drag down deliverability for every other shared-pool sender. If your sends suddenly land here, the fix isn't the IP - it's whatever's driving the bounce rate (see the [bounce categories](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#the-four-bounce-categories) below).

---

## Prerequisites and Domain Reputation

Automating the IP side doesn't touch domain reputation, list quality, or content - and Salesforce's own [deliverability guidance for MCN](https://help.salesforce.com/s/articleView?id=005225012\&type=1) is explicit that these remain the customer's responsibility. Treat them as prerequisites to check before you send anything meaningful, not cleanup you get to later.

### Prerequisites Before You Send

| Requirement            | Task                                                                                                                                                                                                                                                                                                                                                       | Verification                                                                                                                                                                                     |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SPF & DKIM             | Authenticate your sending domain once - add the CNAME records Salesforce provides to your DNS ([setup guide](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_and_authenticate_a_sending_domain.htm\&type=5\&language=en_US)). Salesforce signs every send automatically after that. An unverified domain gets no signing at all. | Retrieve email headers ([instructions by provider](https://mxtoolbox.com/Public/Content/EmailHeaders/)) and confirm both pass (with [header analyzer](https://mxtoolbox.com/EmailHeaders.aspx)). |
| DMARC                  | Add a DMARC record to DNS and set an enforcement policy with IT. MCN suggests wording during the same domain setup, but ownership stays with you for as long as the domain sends mail.                                                                                                                                                                     | Same header retrieval: the `Authentication-Results` line reports `dmarc=pass` or `fail` right alongside SPF and DKIM.                                                                            |
| Bulk sender compliance | Meet [Gmail's](https://support.google.com/mail/answer/81126), [Yahoo's](https://senders.yahooinc.com/best-practices/), and [Microsoft's](https://sendersupport.olc.protection.outlook.com/pm/policies.aspx) bulk sender guidelines - these apply to your sending practices regardless of which Salesforce product sends the mail.                          | Cross-check your setup against all three before any warming activity starts.                                                                                                                     |
| Legal compliance       | Meet CAN-SPAM, GDPR, CASL, and other regional email marketing laws based on where your recipients are.                                                                                                                                                                                                                                                     | Confirm consent records, opt-out mechanics, and sender disclosures meet the laws your list touches.                                                                                              |

### Domain vs. Subdomain: Where to Send From

**Never send bulk mail - transactional or marketing - from the same domain your team uses for everyday email.**

MCN's domain authentication works identically whether you point it at your root domain or at a subdomain - Salesforce doesn't force a structure on you. That flexibility means it's entirely possible to authenticate `yourcompany.com` directly and send every campaign from it. Don't do it.

The risk isn't abstract. If a bulk send triggers a spam-folder placement or a blocklist hit, and that domain is the same one your sales team uses in Outlook or Gmail every day, you've just put their one-to-one client emails at risk over a newsletter mistake. Any mistake in the DNS configuration can lead to deliverability issues for your whole organization. That's a far more concrete cost than a dip in a reputation score.

I'd structure it in three:

| Domain                                                | Carries                                    | Why                                                                                                                                                    |
| ----------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Root domain (`yourcompany.com`)                       | Human-sent corporate email only            | Never touches automated sending, so a marketing incident can't threaten your team's ability to email a client.                                         |
| Transactional subdomain (e.g. `mail.yourcompany.com`) | Receipts, password resets, security alerts | Isolated from marketing's higher-variance sending patterns - this is the mail your business genuinely can't afford to have blocked.                    |
| Marketing subdomain (e.g. `m.yourcompany.com`)        | Promotional campaigns                      | Absorbs marketing's higher-risk profile (bigger volume swings, more list-hygiene variance, more complaint exposure) without threatening the other two. |

This mirrors the Transactional vs. Promotional split MCN already runs at the [shared IP pool level](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#transactional-vs-promotional-ips) - lining up domain identity with IP lane gives mailbox providers the cleanest possible signal, and turns a bounce or complaint spike into something you can trace back to a single cause instead of three tangled ones. Keep an eye on that pairing, as MCN won't do it for you. IPs and pools belong to the whole org, not to a domain or brand, and the pool follows the message purpose set on each email. So set Transactional on every email from the transactional subdomain and Promotional on every email from the marketing one, or the two signals drift apart.

> **Note: You Should Know**
>
> Subdomain separation is risk reduction, not a firewall. Subdomain reputation isn't cleanly walled off from the root domain - Google's own Postmaster documentation confirms subdomain signal aggregates up into the organisational (root) domain, and sustained abuse on a subdomain can still be traced back and penalise the parent. The three-way split protects your team's everyday email and your transactional stream from marketing's mistakes day-to-day - it doesn't make marketing's mistakes free.

#### Domain Assignment in Business Units

On a Business Units org (MCN Advanced Edition), the three-way split gains one more rule: an authenticated domain is assigned to all Business Units or to exactly one - never a subset. The assign picker locks a taken domain until it's unassigned from its current Business Unit, so per-Business-Unit sending identities mean per-Business-Unit subdomains, each authenticated and warmed on its own. The IPs don't split that way, though: Salesforce assigns them per org, so every Business Unit sends through the same shared or dedicated pools. Consider two ceilings while planning: the per-Business-Unit picker allows up to 10 domains, and only one authenticated domain can be used for custom link shortening. Full trade-off in [MC Next Business Units](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/business-units/#domains).

### Domain Warming Schedule

Domain reputation is evaluated independently of whatever Salesforce automates on the IP side, and how much warming you actually need depends entirely on where the domain you're about to send from has been. There are three realistic starting points:

#### Happy Path: Existing Domain, Good Reputation

Most MCN customers don't cut over in one move - they run a parallel migration, standing up a brand new subdomain for MCN while the old tool keeps sending from its existing one. That new subdomain has no sending history of its own, but it sits under a root domain that already does, and that's not nothing: per Google's own Postmaster documentation, a new subdomain of an established, reputable root domain inherits some starting trust, which is why warmup on it typically moves faster than warming a domain with no history anywhere in the family.

The same logic applies even more directly if you're moving the exact same subdomain over rather than running in parallel - the reputation you built there doesn't evaporate just because the sending infrastructure behind it changed (unless you paused sends for over a month). Domain and IP reputation are evaluated separately, and mailbox providers aren't resetting their trust in an identity just because Salesforce is now the one sending on its behalf.

Either way, I'd still watch the first few sends closely - the sending infrastructure genuinely is new even when the domain history isn't - but there's no reason to run the full multi-week ramp from the New Path below as if this were a domain with zero signal anywhere. Ramp over days rather than weeks, and hold yourself to the same bounce (**2%**) and complaint (**0.1%**) ceilings as any other path - if either creeps up, that's your signal the "good reputation" assumption didn't survive the platform switch.

#### Bad Path: Existing Domain, Bad Reputation

If you're migrating specifically because deliverability was already bad on the old platform, don't carry that subdomain's reputation into MCN with you. Provision a fresh subdomain (or even domain, depending on how bad it was) or wait at least a month before reusing the old one. Treat the migration as the reputation reset it should be - dragging a damaged identity onto new sending infrastructure just means inheriting the same problems with a new vendor attached (and potentially getting a fast track to Gray Pool).

#### New Path: Brand New Domain

This is actually the least common scenario for MCN customers - most arrive with an existing domain and sending history from somewhere else - but it's the one Salesforce's own guidance covers most literally.

Even on a fully shared, fully automated IP, a brand-new sending domain starts at zero reputation. Google, Microsoft, Yahoo, and Apple all weight domain reputation as a primary signal now, with IP reputation as the fallback for an unknown domain - so warming the domain is still a manual, planned exercise, IP automation notwithstanding.

**Salesforce's Plan**

Salesforce's [domain warming guidance](https://help.salesforce.com/s/articleView?id=005318368\&type=1\&language=en_US) lays out the first week like this:

| Day | Daily Max Volume |
| --- | ---------------- |
| 1-3 | 500              |
| 4-5 | 1,000            |
| 6   | 1,500            |
| 7   | 2,000            |
| 8   | 2,500            |

Past week one, expand the audience by one additional month of engagement history each week: week two goes to subscribers engaged in the last two months, week three to the last three, and so on. From week six onward, stop sending to anyone with no engagement in the past six months - by then they're doing more harm to your reputation than good. Once you've sent to 60-70% of your total addressable audience, you can open sending to everyone. Most accounts complete the full ramp in four to seven weeks.

**My Plan**

I find Salesforce's plan overly conservative for most accounts - it treats every recipient identically regardless of which mailbox provider is actually evaluating your reputation, and those providers don't move at the same pace or on the same signals. I'd split the audience by receiving domain instead and warm each segment on its own curve:

- **Microsoft** (outlook.com, hotmail.com, live.com, msn.com)
- **Yahoo** (yahoo.com, aol.com, and Yahoo-owned domains)
- **Google** (gmail.com, googlemail.com)
- **Everyone else**, grouped as one remaining segment

> **Note: You Should Know**
>
> Depending on your audience, you may need to split the "Everyone else" segment further. If you have a large number of recipients on a single ISP (e.g., Comcast, NHS), treat that ISP as its own segment and warm it independently.

Warm each segment independently, doubling volume daily - **500 → 1000 → 2000 → 4000** and onward - rather than Salesforce's flatter week-one ramp. The doubling curve gets you to meaningful volume faster on the segments that behave well, while keeping every segment small enough early on that a bad signal from one provider doesn't force you to slow down on all of them.

Watch bounce and complaint rate per segment, not just in aggregate - a spike on Yahoo shouldn't automatically throttle your Google-bound volume, and vice versa. If a segment spikes, hold or step back that segment specifically before doubling again; don't restart the whole plan over one provider's bad day.

![Flowchart titled Marketing Cloud Next: New Domain Warm-Up. Your audience is split by receiving domain into four segments: Microsoft (outlook.com, hotmail.com, live.com, msn.com), Yahoo (yahoo.com, aol.com and Yahoo-owned domains), Google (gmail.com, googlemail.com) and everyone else, with a big single ISP split out; in B2B, many company domains in that last segment run on Microsoft 365 or Google Workspace. Each segment doubles its daily volume: 500, 1,000, 2,000 and 4,000 on days 1 to 4. Microsoft reacts slower, as SNDS data lags 24 to 72 hours. In the example, Yahoo's bounces spike on day 3, so it steps back to 1,000 on day 4, while Google keeps doubling. Every day, for each segment on its own: bounces at 2% or more step it back to the last good volume; complaints at 0.1% or more pause the warm-up to check the list and the content; under both, double tomorrow's volume.](https://mateuszdabrowski.pl/img/article/article-image-mcn-domain-warmup-light.webp)

Diagram: my plan for a brand new domain, with each mailbox provider warmed on its own doubling curve and held back on its own when it spikes. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.3Zxrb9pIGIX_ysi7VS8yyHdTVuoq16rapoqa7marVT8MMAlWjMfyJYSu8t_3nfEFu5DMwFJsnA8QGzDvOT4ez-Px8K9yrwx1VcHwpOh9U-triqq8gwUe5gRcQSc-TSfoE-gYwuMcndIZWIyucTTr_Rmi0QJdYM8f0Qd0GdF7bwIaVa6mCIxaGHzB9kKh7j2r40QZ_pNVk3iJT7T8k7UdrSohe-uDMjQsVVmwJ6g8ZuvmytC0NFWZwsoBrPwOz5oGKzB71WcPX57QApu9gZd-0U9d8-QtLJ2zz6rKG1jpaqyQF6yQRZyQWS_1VNQDDT7pZWtUFOMg7sUk8m5YzbDB6wiH1Zpm-OEjJPGEphB-5jHxfS-MPSg8iVIC1YIieN_f7GsSOA6Vx8dHtWKGLmWGbawxw3SeNmN1FxZWnDvHpm3nVgxaYgVOJx5rqZZmnPt0_oVEMy_ArEmrODIwuCW6oVU8MZzME3vVk2P2UE_B59rSNWysb8PnSve-wvGPippAeuh7CTsEIjIm3j2L2IR7W3rK_zJPdTfz1Pmfnipj7I9fzVEPGYPXyo_2miv2Ls2ceeOIxvQmqbt5WR6oPx5ptUNNdx3upDV4xkmT_xVOupb71j0vnVSVvjKEZKnwWHX1olLXPmzTtrQtO25iuVbKHazx7rkjk6aJT-ldf0xByZQm8F1-tuB79yT7bxYH7J_Cp9Jf5pO5G594qduYgxeaZK4sy662Wga3RrefiVXZNn2uLV3z5qTPK4RQmdVQKWtq_Av7qegsow-yGo1qjZaV1fjMWcbmvq_uFmM3u4VVIGpI1yg-evBiScGOtZngU72FeiGFuiiFbnaesExtNYV83T5SKDi9O05Wo65ttlN0VWttDiUlb5xDo505NEQ51FmHkynW1gTR2VcQDUHroGdttjnYMIlGi5MoqXnzKJrtjKIpjKKTnQSgv77mzGzsK4umYL84WcttGhtm0WpxFiU1b55Fq4WC-cUcme6zNXDWdJ9t62m9nwkeJzGKId8kGqKrT6dX_EII8vFtjAyr5xrQq06juEWd5wWeUirsNO-Zxr7mRbWQxLhfchS2NYbx78hoC1MOYAgHE8Rd6dF5QCY547cuSFIE1hCC8QJl8MvoBH9xuRLsZXQBvorwCcHLaIi8luETXVTtCHaV8ZPVe8jMVcRPyFvm1rx1emSdLeNXLm0cPwF3mB1hrTJ-knoPmrOK-AkZy8wZq7nWT4AaZoEaXWn9ZPUeMlpxsRJYtTVXnT1gNoQ-RN4NGkE9kGoUh94dQTQAwFogE-QkJEQjPL5DCUU8DcWLVos6ybeU3vpEdJhae8at90VVLeStzDEp4LK2Bq7b5UBX9n3FcuuiIwNYVkOAlVUoQ1hWJwgr0yuBWFYXEKvMn5CxrIYYq5I_AXRYHYGsZQJlBR8yZZUJFGKW3dCwViWBAu6wO8JZywRKCj5o0CoTKCQtu6nRrEoEBexhd2QoaxlBScEHDVuZWjFtWVvT1h-EhDGa0HTke8HtMBt2eFkQ14QCfAU04aNcyEta1EOOSCy8rdDZM1qd3ZNoQQOCiB-3lLCYbVJ85WzNV0fBAtFkSqJ83Oq3_LZVmiYIo5F3i2KImk_Qh6vLlgVKBrichoCL1SeDW04ncIuplYAtpwuwlSdPiFpOQ6hVJk94Q103QKvInqzcQ8asPHuG-B7WZiCrzJ6AONyOIFaRPUm5Bw1YefaEeOU2hVdl-ASs4XYErorwSco9aLRiWsVg5WwNVsfG8RDNMPSFx3QWsuf8Li4UpQEbrSonISHTsRGNUDYwg65pdBeHeEza1DdOffKFTRKUmyNYy4Wbm2UYz4z5MXBi43cqugEnCB5PUUz4pGNmlZfEiM6DYe7IPY5e9XpMUS-MvBmOFq9zd-zdzCJ0V93ZbBZhPm5Zb9hOydiL2UTd1RuU7LdVyDIG2RRCXRts17TV5xAe54OoaTABJjNe_F7ORT3Rzwy9bt1uyFTrOwZ6g-absSk7UHw4RBJ541z3Jxp3UtaTe6f19fa6x4bDZdnVqZ2oiubMsba7JenpCyJX1XH6ZEqQj-OEjbpO0D3109n6iyR20xdJQpzGRNbLgbYfLy9ZUdzEOZtHnYZDNJ4SZi3z1QNf2W3DbGFMg4T9BEIrveWXGonkxM0tvH12avVT3p7yoiCkMxpFdP4ybnU8-eW03srk6vx3JPqwFdYQfGfXBDQ4b5U_x1CZ2x7SiP9kAjz1RjQB4bXfaqhuu_rWhIbsfdzygD2sXB01oErlV_bSO75_L3AwxQmUxj43LtZHlDWoE_jIEVsV4YmXxmyf_KCxNl9hh_qK7TaprX530A7FlRtuUl318vwOteWbbUZZ1qv7JB_IZTewWnDk3U6Tmqr81F19k09ukp8sS1U-8p9D4Q3SxGNyYBdk_XSct4z5b3jQvOmzlk0f2PKtbszXZYd3S2fW7PBan3C_u13en0z5MwaVKjYIz5PKV_NT9FcONkCl1k0y9KRBhfTSn7LPsdbGlkfo2-Pjfw)

> **Note: You Should Know**
>
> Microsoft is slower than Google and Yahoo to react to warming, in both directions. A volume spike or complaint problem takes longer to surface in Microsoft's signals - SNDS data itself typically lags 24-72 hours behind actual sending - and a genuine improvement in your sending behaviour takes longer to translate into better delivery than it does on Gmail or Yahoo. Don't conclude your Microsoft segment "isn't working" after a few days the way you might for Google - give it real time before adjusting the plan.

Two numbers to hold yourself to throughout, on either plan: keep bounce rate under **2%** and complaint rate under **0.1%**. If bounces creep up, or engagement dips, scale back to the last volume level that performed well before continuing the ramp - don't push through a bad signal hoping it self-corrects. If complaints creep up, pause the warm-up instead: they point at your list or your content.

Postmaster tools for each provider give you the clearest insight into how your domain is being evaluated, and are worth checking daily during the ramp. If you see a problem, investigate it before continuing - don't just keep sending and hope it fixes itself.

### List Hygiene as a Reputation Multiplier

**Switching platforms will not make previously bounced addresses deliverable.**

If you're importing subscribers into MCN from another platform, only bring across addresses that have never hard-bounced or unsubscribed, and that have shown genuine engagement in the past 6 months. A hard bounce is a property of the address, not the sending platform - reintroducing it through a new tool just repeats the same failed delivery and damages the new domain's reputation from day one.

The same discipline applies ongoing, not just at migration:

- Suppress subscribers inactive for over 6 months.
- Never use purchased or rented lists - they're the single most common cause of spam-trap hits.
- Use confirmed (double) opt-in for new subscribers wherever your process allows it.
- Run a scheduled hygiene pass rather than waiting for a deliverability incident to trigger one.

List quality compounds. A domain that only ever sends to engaged recipients builds reputation faster and protects it longer than one that occasionally sends to a stale segment "just to see".

### Content and Authentication Checks

- Keep the unsubscribe link visible and functional without requiring a login - gating it behind authentication is a common, avoidable cause of spam complaints (a recipient who can't unsubscribe easily will complain instead). Rule of thumb: unsubscribe should be as easy as subscribe - if not easier.
- Include a physical mailing address where CAN-SPAM applies.
- Run new templates through mail testing tool before a big send - find issues with spam filters, broken links, or missing images before they reach a live audience.

Salesforce's own deliverability guidance, published for the whole Salesforce Marketing family, is worth a read alongside this article - it covers related topics this piece doesn't: CAPTCHA/bot protection on signup forms, concrete spam-filter content triggers, named reputation-checking tools, and per-product hard-bounce removal mechanics.

[Read Deliverability Fundamentals](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_delivery_basics.htm\&type=5\&language=en_US)

---

## Monitoring: Where to Watch Deliverability and Bounces

With IP-side warming automated, your job shifts from tuning a ramp curve to watching signal. For anything beyond a quick glance, **build a custom report on the Marketing Performance Semantic Model** - Salesforce confirmed it supports the exact same Row-Level Formula, Summary Formula, and Report Subscription mechanism that used to live on the All Email Activities report, and unlike that report, it isn't gated by a provisioning-date cutoff. All Email Activities itself is legacy-only now: the underlying Marketing Analytics package is available only to orgs whose default Data Space was provisioned before the Summer '26 release, and isn't offered at all to anyone provisioned after that - including every new MCN Growth or Advanced customer. If your org still has it, it works exactly as it always has; if not, the Semantic Model report is the direct replacement.

| Approach                                    | Availability                                         | Ease of Use                                                           | Flexibility                                                                                     | Cost                                                                            |
| ------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Marketing Performance Dashboard             | Every MCN org                                        | High - pre-built cards and filters, no query writing                  | Low - locked to whatever's exposed on the tab                                                   | Data Cloud credits to run, plus the Tableau Next permission set just to view it |
| Marketing Performance Semantic Model Report | Every MCN org                                        | Medium - standard report builder, you choose the fields and groupings | High - full Row-Level/Summary Formula support, same as a classic report                         | None beyond what Marketing Performance itself requires                          |
| Query Editor (SQL)                          | Every MCN org                                        | Low - you're writing SQL against the Data Cloud DMO yourself          | High - full control over fields, joins, and date logic                                          | Data Cloud query credits                                                        |
| All Email Activities Report                 | **Legacy only** - orgs provisioned before Summer '26 | Medium - toggle Detail Rows, standard report filters and groupings    | Medium - reshape within the report framework, but you're still working with a fixed report type | None - native Salesforce reporting, no Data 360 credits                         |

For a daily glance, the dashboard is the starting point. For routine bounce-rate alerting (see [Turning Thresholds into Alerts](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#turning-thresholds-into-alerts)), build around the Semantic Model report instead - it's free, available to every org, and it's exactly what Report Subscription conditions attach to. Reach for the Query Editor when neither prebuilt view covers what you need, and treat All Email Activities as a bonus if your org happens to still have it.

### Three Ways to Monitor Send Health

**Marketing Performance Dashboard**

Deliverability reporting lives under **Marketing app > Marketing Performance > Deliverability** - a sub-tab next to "Insights" in the top navigation.

It's the best place for high-level monitoring of your sending health, and the first place to check if you see a sudden spike in bounces or complaints. It also allows you to drill down into the underlying data, and filter it to find the source of any issues.

> **Note: You Should Know**
>
> If you don't see this tab at all, an admin needs to install Marketing Performance in Setup or provide you with **Tableau Next Included App Business User** permission to access it.

**Semantic Model Report**

Go to **Reports > New Report**, and under **Category**, select **Semantic Data Models > Marketing Performance Semantic Model**. It's a 211-field report type built on the same Salesforce Data Objects behind Marketing Performance (Campaign, Market Segment, Flow Version, Individual, and others), and it needs at least one grouping column before it renders anything.

Add the fields relevant to deliverability, grouped under **Calculated Measures** in the column picker: `Email Sends`, `Email Bounces`, `Email Technical/Soft/Hard/Blocked/Unknown Bounces`, and - unlike All Email Activities - **native rate fields**: `Email Bounce Rate`, `Email Soft Bounce Rate`, `Email Hard Bounce Rate`.

> **Note: You Should Know**
>
> This report type keeps two field layers strictly separate, and it matters the moment you touch formulas (see [Turning Thresholds into Alerts](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#turning-thresholds-into-alerts)): the wide, pre-aggregated fields above are **Calculated Measures** - fine as report columns or Report Subscription conditions, but explicitly unsupported inside a Row-Level or Summary Formula. I've filed an [Idea](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/ideas#allow-row-level-and-summary-formulas-to-reference-calculated-insights) asking Salesforce to close this gap.

**MCN Query Editor**

```sql title="A 30-day lookback for correlating spikes with bounce timing"
SELECT
      CAST("ssot__EngagementDateTm__c" AS DATE) -- bucket engagement events by calendar day
    , COUNT(*)
FROM "ssot__EmailEngagement__dlm"
WHERE "ssot__DataSourceId__c" LIKE 'MessagingEvents%'
  AND "ssot__EmailRecipientSendStatus__c" = 'SENT'
  AND "ssot__EngagementDateTm__c" >= CURRENT_TIMESTAMP - INTERVAL '30' DAY
GROUP BY CAST("ssot__EngagementDateTm__c" AS DATE)
ORDER BY CAST("ssot__EngagementDateTm__c" AS DATE) ASC
LIMIT 30
```

Run this in the Query Editor workspace against Data Cloud when you need the raw daily counts rather than a dashboard view - useful if you want to correlate it with data not available in the standard dashboard or report.

**All Email Activities Report (Legacy)**

Open the **All Email Activities** standard report - Analytics tab > Email Engagement Reports folder - and turn off **Detail Rows**. The report has one row per send/open/bounce/unsubscribe/click, each a boolean column, so collapsing detail rows and summing **Is Sent** per day gives the cleanest view for spotting a single-day jump against your typical average without wading through row-level data.

> **Note: You Should Know**
>
> This report only exists for orgs whose default Data Space was provisioned before Summer '26 - Salesforce confirmed the underlying Marketing Analytics package isn't offered at all to anyone provisioned after that cutoff, including every new MCN Growth or Advanced customer, and there's no self-service install path around it. If your Analytics tab has no Email Engagement Reports folder, that's not a missed setup step - use Marketing Performance or the Query Editor instead.

### The Four Bounce Categories

Prior to the May 2026 bounce management update, MCN only distinguished Soft and Hard bounces. Since then, two additional categories - Block and Technical - split out from it, giving a more precise read on whether a bounce is about the recipient, your reputation, or the mail infrastructure itself.

> **Note: You Should Know**
>
> Bounces logged before the May 2026 update keep their original Soft/Hard classification - they are not retroactively reclassified. Expect your historical Soft and Hard bounce rates to shift once the new categories start capturing what used to be lumped into them.

| Category      | Common Causes                                                                             | System Behaviour                                                         | Suppression                                                                                 | Actionable Thresholds                                                                                                                                                |
| ------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Soft**      | Mailbox full, temporary inactivity, greylisting, transient rate limiting, DNS timeouts    | Not suppressed; retried automatically over a 12-hour window              | None - address stays eligible                                                               | Same address soft-bounces 30+ consecutive days (especially "mailbox full") → suppress manually. Rate exceeds 10% for a specific ISP → investigate an ISP-side issue. |
| **Block**     | SPF/DKIM/DMARC failures, IP or domain on a blocklist, high-complaint rate                 | Not suppressed; retried over 12 hours if the original response was a 4xx | None                                                                                        | Rate exceeds 2% → verify authentication, check ISP postmaster tools, check blocklist status.                                                                         |
| **Technical** | DNS resolution errors, SMTP/TLS handshake failures, protocol mismatches, routing problems | Not suppressed; retried over 12 hours if the original response was a 4xx | None                                                                                        | Rate exceeds 5% across multiple ISPs for 24+ hours, or persistent connection errors → contact Support. Often correlates with volume spikes or IP warming windows.    |
| **Hard**      | Address doesn't exist, malformed syntax, domain has no mail servers, account closed       | Suppressed; no retries                                                   | Permanent, tied to the email address (not the contact record), specific to your MCN account | Rate is rising at all → audit list acquisition and import sources, not the sending infrastructure.                                                                   |

Soft, Block, and Technical bounces are diagnostic signals about your practices or the mail path, not a verdict on the recipient - which is why none of them suppress the address. Hard bounces are the only category that's actually about the address itself, and that's the only one MCN locks out permanently; resetting one requires a Support case, and Salesforce recommends doing that only for confirmed false positives (a temporary major-ISP outage, or a whitelisted corporate firewall), not routinely.

> **Note: You Should Know**
>
> **A spam complaint isn't a bounce - it's a separate, post-delivery signal, and it might suppress the address.** When a recipient marks your email as spam, some ISPs forward it back through a feedback loop as an Abuse Reporting Format (ARF) reply, and that specific subscriber is unsubscribed immediately - independent of anything in the bounce table above. However, if you start getting a lot of complaints, the ISP may start blocking your mail entirely, which will show up as Block bounces in the table above.

### Turning Thresholds into Alerts

Checking a dashboard daily doesn't scale, and the thresholds above are exactly the kind of condition that should actively notify you instead of waiting to be noticed. Salesforce's native **Report Subscription conditions** turn either report into a push alert. Which build you need depends on how many thresholds you want watched at once - so start with the quick method, and only reach for the fuller one if it doesn't cover your case.

#### Quick Method: Subscribe Directly to Hard Bounce Rate

**No formulas required - the rate is already a field on the report.** Hard bounces are the category worth watching on their own: they're permanent, they're about your list rather than a transient mail-path issue, and any non-zero rate is worth investigating (see [the table above](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#the-four-bounce-categories)). Both report types expose it natively - `Email Hard Bounce Rate` as a Calculated Measure on the Semantic Model report, `Is Bounced` filtered to Hard on All Email Activities - so a subscription condition can point straight at it.

1. From the report, select **Subscribe**.
2. Set a daily schedule.
3. Under **Conditions**, select **Add conditions to this report**, and pick the rate field directly from the **Aggregate** dropdown - e.g. `Email Hard Bounce Rate greater than 0.01`.
4. Choose **Summary + Report** for the full breakdown attached, or **Summary only** for a lighter alert, add recipients, and save.

> **Note: You Should Know**
>
> Multiple conditions on a native subscription are joined with **AND** - "you will get notified when all of the conditions are met". That covers a single threshold fine, but it can't express "alert me if *either* Hard *or* Soft breaches its own threshold" - each added condition narrows the trigger, it doesn't widen it. That gap is exactly what the fuller method below exists to close - and exactly what I'm asking Salesforce to fix directly in [this Idea](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/ideas#allow-row-level-and-summary-formulas-to-reference-calculated-insights): letting Conditions OR against each other would make most of the fuller method below unnecessary.

#### Fuller Method: OR-Combine Multiple Category Thresholds

**Reach for this when you want to watch all bounce categories against their own thresholds in a single alert.** This needs the two-layer Row-Level + Summary Formula pattern, and on the Semantic Model report specifically, the formula syntax has real, undocumented differences from a classic Lightning report worth knowing before you start.

> **Note: You Should Know**
>
> There is a platform limit of **5 Row-Level Formulas and 5 Summary Formulas per report**.

1. **Calculate each bounce category to enable threshold-based alerts**. Row-Level Formulas can only reference the report's raw, one-row-per-event fields (`Send Status`, `Bounce Type` under Logical View: Engagement Union) - pointing one at a Calculated Measure like `Email Bounce Rate` fails outright with *"Row-level formula is not supported on calculated measures or calculated dimensions"*. Reference the raw fields, without aggregate suffix, compared to a quoted string. Build `Is_Sent` first - it's the denominator every rate below divides by:

```text title="Row-Level Formula - Is_Sent (Number, 0 decimals)"
IF(Logical_View_Engagement_Union.Send_Status = "SENT", 1, 0)
```

```text title="Row-Level Formula - Is_Soft_Bounce (Number, 0 decimals)"
IF(Logical_View_Engagement_Union.Bounce_Type = "Soft", 1, 0)
```

```text title="Row-Level Formula - Is_Block_Bounce (Number, 0 decimals)"
IF(Logical_View_Engagement_Union.Bounce_Type = "Block", 1, 0)
```

```text title="Row-Level Formula - Is_Technical_Bounce (Number, 0 decimals)"
IF(Logical_View_Engagement_Union.Bounce_Type = "Technical", 1, 0)
```

```text title="Row-Level Formula - Is_Hard_Bounce (Number, 0 decimals)"
IF(Logical_View_Engagement_Union.Bounce_Type = "Hard", 1, 0)
```

That's five Row-Level Formulas which hits the five row-level formulas per report limit exactly. That also means this design leaves no spare slot: watching anything beyond these five, like per-ISP breakdown, needs a second report or checking those details in another place.

2. **Add missing category-specific bounce rates**. `Email Bounce Rate`, `Email Soft Bounce Rate`, and `Email Hard Bounce Rate` are already available as Calculated Measure columns (see the Semantic Model Report tab above), but Block and Technical don't (yet?) have a native rate field, only raw count columns (`Email Blocked Bounces`, `Email Technical Bounces`). Thankfully you can build the rate yourself for those two, using Summary Formulas based on the Row-Level flags created in step 1:

```text title="Summary Formula - Block_Bounce_Rate (Number, 2 decimals)"
CDF{Is_Block_Bounce}:SUM / CDF{Is_Sent}:SUM
```

```text title="Summary Formula - Technical_Bounce_Rate (Number, 2 decimals)"
CDF{Is_Technical_Bounce}:SUM / CDF{Is_Sent}:SUM
```

Add available out-of-the-box columns `Email Bounce Rate`, `Email Soft Bounce Rate`, and `Email Hard Bounce Rate` alongside these two to cover all four categories plus the overall rate in the report. If Salesforce adds native `Email Block Bounce Rate`/`Email Technical Bounce Rate` fields later (the category split itself only shipped May 2026, so rate-field coverage may still be catching up), these two formulas become redundant too - worth re-checking the column picker before building them.

> **Note: You Should Know**
>
> The examples above write `CDF{Field_Name}` instead of a hardcoded `CDF2`/`CDF3`/etc. because the exact numbers might be different for you.
>
> Use Fields sidebar **Insert** to add each Row-Level Formula with the correct for you number or paste the whole formula into Einstein sidebar and let it do the work for you. The `CDF{Field_Name}` syntax is a placeholder that Einstein can resolve to the correct `CDFn` for your report automatically, so you don't have to track which number landed on which field.
>
> Referencing a Row-Level Formula field inside a Summary Formula by the name you gave it - `Is_Soft_Bounce:SUM` - fails with *"Field ... does not exist. Check spelling".* Salesforce silently reassigns each Row-Level Formula an internal alias (`CDF1`, `CDF2`...) that only surfaces if you **Insert** the field from the Fields panel rather than typing its name - the formula box shows only the opaque code from that point on. That numbering isn't portable either: which alias lands on which field depends on creation order within that specific report, so `Is_Sent` might be `CDF1` in one report and `CDF3` in another.
>
> I've filed an [Idea](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/ideas#reference-row-level-formula-fields-by-their-name-in-summary-formulas) asking Salesforce to let Summary Formulas address a field by name instead, to make our life a little bit easier.

3. **Combine everything into one subscribable flag**. Summary Formulas can't reference other Summary Formulas either (same limitation as a classic Lightning report), so this one has to recompute every condition itself rather than chain through step 2's per-category formulas. It checks all bounce categories and Gray Pool thresholds at once as per the [table above](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#the-four-bounce-categories), returning `1` if any of them are breached and `0` otherwise. Perfect for the subscription condition.

Paste below as-is to Formula Einstein so it can resolve the `CDF{Field_Name}` aliases for you.

```text title="Summary Formula - Is_Deliverability_At_Risk (Number, combined flag)"
IF(OR(CDF{Is_Soft_Bounce}:SUM / CDF{Is_Sent}:SUM > 0.10, CDF{Is_Block_Bounce}:SUM / CDF{Is_Sent}:SUM > 0.02, CDF{Is_Technical_Bounce}:SUM / CDF{Is_Sent}:SUM > 0.05, CDF{Is_Hard_Bounce}:SUM / CDF{Is_Sent}:SUM > 0.01, (CDF{Is_Soft_Bounce}:SUM + CDF{Is_Block_Bounce}:SUM + CDF{Is_Technical_Bounce}:SUM + CDF{Is_Hard_Bounce}:SUM) / CDF{Is_Sent}:SUM > 0.05), 1, 0)
```

Subscribe the same way as the quick method above, with **Aggregate** `Is_Deliverability_At_Risk`, **Operator** `Equals`, **Value** `1`.

### Debugging a Bounce Spike

When an alert (or the dashboard) flags a spike, work through it in this order:

1. **Correlate timing.** Check Delivery Status Trends By Day on the Deliverability tab, your Semantic Model report, the Query Editor output, or All Email Activities (if your org still has it) for a volume spike on the same date. A jump in Technical or Soft bounces - particularly the `4.4.7 (delivery time expired)` code - very often just means you sent noticeably more than your recent average and ISPs are deferring as a warning, not a hard rejection.
2. **Identify the dominant category and ISP.** If Block or Technical bounces cluster on one provider, go straight to that provider's postmaster tool - Gmail Postmaster Tools, Microsoft SNDS, or Yahoo Postmaster - for the reputation signal they're seeing on their end.
3. **Check blocklist status** with a tool like MXToolbox, especially if Block bounces reference IP reputation directly.
4. **Re-validate authentication** via header retrieval, particularly if the spike coincides with a domain or template change.
5. **For the Microsoft-specific `5.7.1` hard bounce**, remember Microsoft evaluates more than the sending IP - fixing the underlying sending behaviour (volume discipline, list hygiene) matters more than waiting for a block to lift, because the same bounce will recur if the behaviour doesn't change.
6. **Scale back, don't push through.** Drop volume to the last level that didn't trigger the spike, then resume the ramp from [Domain Warming Schedule](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/#domain-warming-schedule) rather than jumping straight back to full volume.

---

## Sum Up

1. **Don't build a manual IP warming plan on MCN** unless you asked for an immediate or customer-managed transition - the default path is automated per pool and per lane over 30 days, and mid-campaign IP splitting during the ramp is expected behaviour, not a bug. Just keep your volume steady while it runs.
2. **Make sure your sending domain is warm regardless of IP automation** - ISPs weight domain reputation when deciding on what will happen with your emails.
3. **Never send bulk mail from the same domain your team uses for everyday email** - split root domain, transactional subdomain, and marketing subdomain so one bad campaign can't threaten the other two.
4. **Treat list hygiene as reputation infrastructure, not cleanup** - never re-import addresses that previously hard-bounced or unsubscribed elsewhere, and hold bounce/complaint rate under 2%/0.1% throughout any warming ramp.
5. **Replace manual dashboard-checking with a Report Subscription alert** - start with a direct condition on `Email Hard Bounce Rate` (no formulas needed), and only build the Row-Level + Summary Formula OR-combination if you need multiple category thresholds watched in one alert - then diagnose by bounce category and correlate with send volume before reacting to any spike.
