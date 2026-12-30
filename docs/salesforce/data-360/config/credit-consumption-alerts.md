# Data 360 Credit Consumption Alerts

> Burn now, pay later. Data 360 warns you only after half of your credits are gone. Get alerted earlier, and against the month of your contract.

Source: https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-30  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Data 360 Credit Consumption

**Data 360 (formerly Data Cloud) doesn't stop when your credits run out. It keeps processing and sends you the bill.**

Nearly everything in Data 360 (formerly Data Cloud) is [consumption-based](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/). Every data stream refresh, identity resolution run, Calculated Insight and segment publish burns credits from the pool you bought for the contract term, and that pool has no hard cap.

Once you consume 100% of a card, Salesforce [keeps the platform running and bills you for the extra usage at the end of each month](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm\&type=5), at the usage rate from your Order Form. Burn through the pool in month 9 of a 12-month contract, and every credit during the last quarter bills at that overage rate.

The monitoring is on you.

Digital Wallet, the app that tracks every consumption-based product in your org (Data 360, Agentforce and more), gives you three ways to watch it:

- The Consumption Cards homepage, with consumed and remaining credits per card
- The Consumption Insights page, with usage per day and usage type
- The Consumption Threshold Alerts flow

The first two help only when someone remembers to look at them. The third one sends you alerts on its own - the strongest tool for the job.

Let's dive into it threshold by threshold, from what the flow does out of the box to a custom flow that alerts you on the day you run ahead of your burn plan.

Both flows work for more than Data 360. They read every consumption card in Digital Wallet, and they can also watch Einstein Requests for Agentforce, Flex Credits, and the Salesforce Message Credits cards for Email, SMS, WhatsApp and Mobile App that Marketing Cloud Next (MCN) and [Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mceplus_dw_message_credits.htm\&type=5) sends draw on.

> **Note: You Should Know**
>
> Digital Wallet is a monitoring tool, and your monthly statement stays the [source of truth for billing](https://help.salesforce.com/s/articleView?id=xcloud.wallet_faq_fundamentals.htm\&type=5). Usage refreshes every few hours under normal conditions, but new products and contract changes can take 24-48 hours to show up. Treat every alert below as an early warning, and check the statement for the numbers you report to finance.
>
> Running Data 360 on a Profiles or Enterprise Profiles licence? Digital Wallet doesn't show the profile count yet (the meter that licence bills on). Until it's added, count your billable profiles by hand: the known unified profiles plus 4% of the anonymous ones from each active ruleset's Identity Resolution Summary, plus every record in DLOs mapped to Profile DMOs outside your rulesets.

---

## Digital Wallet Consumption Threshold Alerts

**Salesforce ships a ready-made alert flow, but it does nothing until you activate it.**

The Consumption Threshold Alerts flow is a flow template built on two Digital Wallet actions. [Compute Consumption](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_compute_consumption.htm\&type=5) reads usage and entitlement for every consumption card in your org, and [Create Consumption Alert](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_consumption_alert.htm\&type=5) records an alert and notifies users when a card crosses a threshold.

Neither action consumes credits, but the flow counts toward your org's flow limits. You need the Manage Flow permission to activate it, and View Consumption to open the Consumption Cards it reports on.

To activate it:

1. In Setup, go to **Flows** and click **New Flow**.
2. Search for the **Consumption Threshold Alerts** template and select it. Flow Builder opens it as a new, unsaved flow.
3. Follow the on-screen instructions, and set the recipients before you go further (see [Custom Alert Recipients](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-alert-recipients)).
4. Click **Save**, then **Activate**.

Why the recipients first? By default, every user with the System Administrator profile gets the alerts. Before you activate the flow, make sure all your recipients know what the alert means and what to do when it arrives.

Your edits change only your flow, never the template, and you can always create a clean copy and start over. Digital Wallet Home has a shortcut to it too - **Set Up Consumption Alerts > Set Up** opens the template in Flow Builder, and **Save As New Flow** makes the copy.

It's best to activate it on the first day the org has a consumption card, not at go-live, because testing isn't free either. Sandbox usage consumes credits from the production org at a [discounted rate](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_billing_considerations.htm\&type=5) (80% of the production rates on the [Data Services](https://www.salesforce.com/data/rates/multipliers/) or [Flex Credits](https://www.salesforce.com/agentforce/rates/) rate card), and test resources inside the production org bill at the full rate. Even simple per-record lookups may get extremely expensive if not configured correctly.

> **Note: You Should Know**
>
> You can open the Consumption Threshold Alerts flow in a sandbox, but you can't run it there. Digital Wallet actions aren't supported in sandboxes - they fail with "This action can't be executed in a sandbox environment." A demo or developer org without consumption cards rejects them too, with an "Unsupported action type" error.
>
> You can test a flow's logic in those orgs, but the full flow runs only in production.
>
> Before activating, check **Setup > Process Automation Settings**. Salesforce's [setup steps](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm\&type=5) ask for a Default Workflow User that is active, has a verified email address and isn't the Integration User. While it is blank, Flow Builder warns on the flow's Start element.

### Default Consumption Alerts

Out of the box, the flow alerts every user with the System Administrator profile when a card crosses **50%, 70%, 80%, 85%, 90%, 95% and 100%** of its purchased entitlement. Each alert lands in the Salesforce notification bell and in their inbox.

The user lookup behind it picks up inactive admins too, up to 1,000 users.

What happens next depends on the threshold.

| Situation                                   | Behaviour                                                                                                                                                                                      |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Card crosses 50%, 70%, 80%, 85%, 90% or 95% | One notification. Nothing more until the card crosses the next threshold.                                                                                                                      |
| Card crosses two thresholds between runs    | One notification, for the higher threshold only. A jump from 45% to 72% sends the 70% alert, and the 50% one never comes.                                                                      |
| Pre-purchased card crosses 100%             | A daily email with the usage status, and a bill for the extra usage at the end of each month.                                                                                                  |
| You buy more credits                        | The consumed percentage drops, and [Help says](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm\&type=5) thresholds you already passed can fire again. |
| Contract expires                            | No more alerts, as they fire only for cards with active entitlements.                                                                                                                          |

The flow checks once a day, at a fixed time, so an alert can arrive up to a day after the card crosses a threshold.

On every run, Compute Consumption reads every consumption card in the org, and with no cards, the flow ends. Otherwise it collects the System Administrators and loops over the cards.

Each card gets its thresholds, and the flow keeps only the highest one the card has crossed. If the card has no equal or higher alert yet, or it is a pre-purchased card past 100%, Create Alert and Notify raises the alert and sends the notifications.

![The Consumption Threshold Alerts flow template in Flow Builder's layout: a Wait, Compute Consumption and a check for cards, then the System Administrator lookups, a loop over the cards that assigns their thresholds, keeps the highest one crossed, and creates an alert after a Wait unless an equal or higher alert already exists.](https://mateuszdabrowski.pl/img/article/article-image-d360-consumption-threshold-alerts-template-light.webp)

Diagram: the out-of-the-box Consumption Threshold Alerts template, as available on 7 November 2026. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zVvrbttGFn6VibBw064skNTFkrcpoNhxG9S5wHYSLFqDoMWRRYQiBQ5lxw38APseu8-w__dR9kn2nJkhOSSH1NCOiwXSuB7OnMt3rnPJ195N79Du9zz40bMHzsHA6vV7P8EvgCTbrjeoCLlYJZSt4tAn85AmKYMpKO0yjG_hfyV6bxDiTPSfkclR7_A3wcp1WQqeJtf5y8EJLD2XQxuc-6V3OLLH_d5d73BsgWAMB297h45t9XsrGJzA4B_wu2VZQsBsuU_B4gg98ApxfLGi_jak8OnGC7eUox2Ed-Q__ybLJF4Tx3JG-9Zs37IvLOuQ_xkA1b_CfxZgIqi83AahT5OLu41K6DS4XqURKIvyyyn5kiMvuvEYh6FYMf9w8c49nf_93YcL92j-9uP8vHd_CTqLWOLkYdI2jU-9bYSSnwhQ0yS4vpb8C518-AJWXQbX20T4GHik_Ea4llwahPwIvCpxc8u5H1EgVrbAnLHgOuKZpDCDM3S4GWzbmhgZgnNSfCTnRNvE2MtXpitarBbfySIOQ4hP0HBAXnmLFQlSKjQmMG0LXBhNYZCR-DYCCnI1GwBlL9fqdUrXGJNV6md0Hd_QeRiSr88q3-5zAAU4LlrAhYy0ECjtQs-2pgK94YGZGwsqBNmQ55LP9xI8vQiI3Dloj7h5GI9EOgtJkUgakytKNmI6AIlhTH09MDycLwpXI1Kar8-qXwoTSkHqQOVG6ALT2HI6waQyoQ3MEaBjugi9hBauQW6E7QGeRbze8G8xx3ABuf47JpHiCc_Mi-a-T8bW34hu_KBhfNo0PtaPzxrmzxrm2zKFVR34QxSkJnYZjh_jvpyLznkz9kauu8XJT-C4XIjCbY9WdPHZXcaJewQOUAEH3CdgmF_r5Wk0MkyLSJ8AfZLRp1que9koI8GSeNGd6oncORmhXwKWQib8EgjssPLibF5tEaF4m4JXU4TmF48Jjn3yNs55V6tkPkupVUcQF9uUukrpHwj-AYgAA3eCYV7xFPoZjRjES24DBt4QYaRFfoB0wCvuL8vI40pkJSfsxD-vS85w2sEAyIaU2NAWERRjFLID5F5KAEGarKG3JLerACpSJbOA5XzhxQDWllGfmz5dwW-IYcVIMolC41aEcZ9wDy0GNGbTrVPQl5-PZOygKFGckmgbhrnR6ky6244H2UOM59gTp4PxOJ8m62mEEJlf2knGk0w0aIeEQtstDOPVogzMSiPeUmwZ4ku_LCj1GY83aNduAh-W5kYfkE843RNLs7leMaEv-MIYVJo4gv4zYw9SZWWHrCAMaYC4k2vYx5AgghwIvUmCEsRJMdGPKYu-S2HBDeVJgqcE6EQzNrdABbWFjZ0X4tIV9KqYWMtuWvHD-RUww7wiaIn2vi9xn4cgsX8nPuuSiHa14lAnQeS7r1AgFxLeL1wgYTYlpaQJBM-7M_KavZN6v-BjucM2CNPJa-sZ_jSONxoHnR2MzPxTzelKJkeyjFtQ2K6ayge8g8-a2zO6pAnuw9uyrwb4o5yCSfrOkTwOktqqkyBh2EnTNZbf0JO_KOA1NXYNCNrTmVl-rvVytSauAqaIMjUKW-AUvidXlPtDIzQb1z8OTMnL_cAgFF4fVyC9SLyIQXpaa3Cdjgwzp-BAkAMRHKie8V4xzPLpYo8sfDeDhcRLLGkJh7uK3htvoyDw9dnPVDBhv_0Fd27YsV0OXvv3Cgg45fyOuXMf8rT7PomXAd-vK0jAlDO6iIX7V6EYH5h5GBAhwAfNwVlB5oBNJOTGgiVtEWdPfMtLAA6LPIsDkbem5Peejv7g9x6mWXHEBFU5pwg_oDhh4n2Lq19opdNgfEbTbRKpWY93gdzb1l66WGH6TThevNbkTnoSUPBZgqlTWfzazyecA0NaagIiEWshxX6bPE-ymPIJ1Cph3hpYgx-XyOin--8rVuaO0MGyB7ZlbNmMNq3wys3mwQafu21hNK03ZKYNItGvxcn1QLUfEi4ZT2r92gcLNiGCHl835E57nAbrIFU-2eqh1IOMxWHRGqglRSr2KrLjCQdAl_InQ7OqiRxJxrG-mW8RaC9bXeR-0Zbrd_CyJ-ftlaTXXCoqG2lxxpY1lYe9xTZJ5NbTbZKQ_Pcf_wS8sRNQyu-9abFpOIbC-b9SuuGtqTL9MRIV5j-PoX0uFrjHlMHmwceD8AYHwBU68x9MzLbEuF6xOilxpLtE2sso1M50_HzaAMhT1UdCaCEgFnA7pDgM741Zus_XKz5FvM2GepAweGp9uubi67MmCoXhuapXd8qqQs3mdFELb2333TnCHWtodYjwbA8imBYbA7pTrDzOa_ubVQwtvghr3DtwFrhZUnY6nkiHMjxqO_RAfEaXaGnDeZeupJJctB1JQavRwKseVL3QnFHdk_nbY_IQkjxbQKj_Sz3JZh3yToO6XfPP_5XyRQh88oLUfUmho8ZtUW17VA4DnKw577OnZn23XE6N2KKbv_egOWHFeR4eS-AZAHQRsEAeVK_liV_u07hD8OTNyBlEAexCfHLFeUEdDEMMGVwg-RL1Hk-sg9kLZA1bE2geP1PGTzHCMN7yjHcLwvMbWyY1QRLFjRNxcDcgla062Y7pmf94S8gyxCZvuKasyWD8vEQYvtVS9tASScqZjR5lqjLDP8FGnGHJROKw45sYyu5mKLuToXZG0zzLNdV4GtqGJyx1B863sk0hBfukJKA32BJ4qQeWIsfBdZBCpfgEuNFUc7SOx7aixPCbBi41bs4wzQk-ZTZihryX1c6oYv1um8IkBVXG23iyq3nXnef8GHNi5T5e9VsX9HHfxmmwvNthjzxqRo7hhYbwVumhAFvOhrYKsZd_ZcVxLK5n0MygT0c4M1gIN5SXcvmJawhtQOn8oWwiTveoUr5qZmqaVTUVusQxXcLeEGcdgyeF8YYmnJmmajbPLurn1ZbhWTR7Fd1UHhNkZCoziqX8HBrfE4SaVcXHYkG13paW1equdhmvqfqdidIUoOXeKlZTDybUo9uELoJNgHW9dEmEvl0-jSpIPzha9P6njxjXBQVcuxwhryJfCY_JaKo5a7IbowNXl8k7beSdqWysy1tnM_ryAF9V4H0Qopf8gVe4uGQDv_OnR-Wrvpz9TAT_uHSZORtx5jwfeDj2Ev9aAo0bL3m-v391vb_gj1zwjvcsH47AC_ev4sSnCX74BGoAgRDXXlT4n2De6fd-gOGJhU-NCuIpSLvPKHbZXnIH1rqvqusYqdtwRZanPWckb7hL14j2wfQpdG8Q5lEwDI1gqF_z5Xf8M0eLwMh6CgTqcjxK-ZGR8k0XU7kTjGT0OaXrSHs6eQoImqR5FBBjMyD0d2fFcw9bi8PTBEODMI-CYWIEg_JQIc_v45kmA04PnkJxhf2DlF1e5ameycepg9Mg-iy15TUif-NZvLXc4HHdIf8BwqVpvC69_9y9S1UJpPGmpwrkGAvUjY9G0O7CDY2Fe5hAtUc8bcKMzIVppasRpOnmqiZOv_eRN7ng-GMnK_0WColZYDjNRy4VwcfGgpvI0SB-dmvThuCkkyA6ilqvql2Itslw0MGlWgnrRDHwoqk5fzPfaXyZq3GeU-48nsxnIqmdxAl_mot56rLPH4P_GkCTetjDA9aeIvrMXHQTmRoDsv6cqw1Q2-oYl-3kNVLpn--2xWYWidCaOTI4HdsphtTotM1Lwm5BWqRXLzda8XT-TDyzF6Ud0RxNmtAcdkazCRiN5C33RW0K5LYfzyaVXM2HSgqMHuQOOhy_nQI53CYKmJcbQ2k0erReMLZ6t3kNMuahkc882szrUXdHbbqc--aVwZ52tLmJZI31QfNgtBXiWceEtoP-rha8fPtgktgcZ5yFlTMcF0NqWDnWwxr1Zml0-DYe_rZuIcwrmBmDLgEV0mVaTrYZgtAgS1DlIVl9xJ45FZSdJ_cVc0007jEaWY1DD9J3-Pj0k-A_ptvZB9e0G48UmfqlIWc8nmZDTSO2ZTmYlXSJa86vu049lqKfiqMCP0AV8WmA7Ux35TNn9KguvY5IcZLclg8m2b-mQt36pSGnXnn50MMQmI13IjB-ut1ucWrfbX97YDnK_vby_v5_)

All thresholds share the same recipients, and 100% is where that matters most. After an overage, a pre-purchased card can stay at or above it until the next invoice. That means a new email every day (and everyone learns to ignore it).

Agree up front who acts on it, and route the alerts to that person with the steps in [Custom Alert Recipients](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-alert-recipients).

Want the alerts in a team inbox? A mail rule can route them - every email comes from `Salesforce Consumption Alerts <noreply@salesforce.com>` and its subject starts with `Consumption Alert:` (as in `Consumption Alert: 100% of Data Services Credits Consumed`). Its body lists the org ID and, for each card, the total, consumed and remaining credits with the contract start and end dates.

The other ways to deliver an alert are in [Alert Notification Channels](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#alert-notification-channels).

The email lists totals per card and says nothing about what consumed them. To [find the cause](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#data-360-credit-monitoring), click **View Consumption Insights by Tags** on the Digital Wallet home page, where reports built on [standard consumption tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_usage_tags_overview.htm\&type=5) show the agents, features and sources behind your consumption.

To split it your own way (by department, cost centre or project), add [custom consumption tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_intro.htm\&type=5) when the org gets its first card. They mark only the usage that comes after you tag a resource.

### Default Consumption Alert Gaps

The first alert arrives when half of your credits are gone. On a 12-month contract, that is good news in month 10 and a disaster in month 2, yet the flow sends the same email in both cases. It knows how much you consumed, never when you consumed it.

And it sends that email to every System Administrator, but the person who owns the Data 360 budget hears about it second-hand, if at all.

Both are fixable. Let me show you how ;)

---

## Customise Data 360 Credit Alerts

**Every change below is an edit to the template flow in Flow Builder, with no flow of your own to build.**

In the diagrams below, green marks a step, outcome or connector you add, an orange dotted border a step you change, and a red dashed border a step you delete. The map next to each one shows where that part sits in the whole flow, with the threshold, recipient and email changes all in place.

### Lower Percentage Thresholds

With the first alert triggering at 50% of the credit budget, the levers left to lower the consumption might be the painful ones (switching off features you bought, or asking for more budget mid-year). If you get a notification at 20%, you can still review an identity resolution ruleset or a data stream schedule before it eats the year. Adding lower thresholds buys you that time, and gives you check-ins while most of your credits are still unused.

![Part of the Consumption Threshold Alerts flow: Clear Threshold Values, then Check Card Conditions splits into Percentage Threshold, with Assign Type (Percent) and the changed Assign Thresholds, and Units Threshold, with Assign Type (Units). Both paths meet at Find Exceeded Thresholds.](https://mateuszdabrowski.pl/img/article/article-image-d360-alerts-lower-thresholds-light.webp)

Diagram: the new thresholds go into Assign Thresholds, the only element you change. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.vZftbts2FIZvheWALBlsQ7It2_WAAW6aFMNWoEiz9kcRCIp1bAuRRYOk7WSBL6D3sSvblewcSpQUW3KVfuxPHFEkz3ue80HqkW_42G3xAH-42-kOOw5v8d_wAUmq9XJFjrDrhQS1EHHIJjFIrcYsFluQbAXIAoHPgWk7ReF6cmWGU_DfDO1b4m_9ekMKzvn4U6rjHP2Xfm7D_xDEa7DbhLPOJe40USqaJybnW3xF6-9R99Br8Qc-9hz0RNHglo-7rtPiCxwc4ODf-Ow4TuYR2Sn5ktuBYyJO8pV6AcXq9D2bijjGPEJIHXYRTBcs0iBN9BlOW6MVBRoHFRPbpASpgzsHuU-_a1hS7uzvfgVLsYFJHLPHF3vvdhi9DN8Cpnf-OSasjzELIzK-R-81TCNFGXnIzh11m8EjK4yssCdW4IiCE_uOONlxhBBoFgJyWmKhsu0iQmw5GbYh9xhWINMPK2CRYmsFIZsJCgA-TdEM0RNrPRVLIGzvijTMKbXYXwlhzwdwCRoNIipSTLy4Zh1OMwqK12khoAQ0ngjNknUcG_i0xaERu1pgushtpICdJqLk_xnf3djQpVntX6OjfmatQdp7jolcz-03ily6ByMj7DSzcpZFrloAxe09pi0lfEAFz7SM5nMseBMSLdgt2Nonzwye6ow2_eI6XW0UZGoeX-y_KWovE1JkeFmlAd4AUs_5BkrGSBUja70RobXJje_Px4go6FxGSehf3E8BQgiLWXuQzvNGdRnFWHtVbXQ4aoSKDDJrkD0xCMf1nNjVRSNM2wFxpML-2fJKz520FywCxSDbjygWPfcKZiDpGnPYO828vBeN-XQtZcbdr1PI_v38D5KnRlY6_XYVnaOgWar4mh5N8_8AWGGng_L0b1F02EJqwn6sgfT7g2eVxn6gq0xThPG0iQMJ-z1dUVlgy16Zd6Im5s0OxkkYMs_5lVWND2vGR3XjXvX4y5r5L2vmuw5dnW6FDEG-1w8xIQqF1kCnQkCUX9GfKxz-6WI0GrkTHP-IoDtYfkpLcQevA7UIpMT79Jh3WZ_vMBS-wB7wyuxql28CedpuJ3ilaqfmztKd3Ip96LTa2WTJzkzfLZLkXYSnmQl4z6OAr_DZXFlrj0ebRYOByaLukwuEOxyZLOpSFhVOz3LVt_P2NEg2gWmvR53BDWJae10v5RKn9Vr8F5wxMPQLOxp9aCugHhDIBzx0DyB0G0E4PODzE6bnVQHoOz8CwKGMr_J9dpvHXmVfOZ0_o-Quc96UfP6xUHslXglJO9APStZaLJ98V9RdB8vLtFjxsqpuc1UNdq8QVX3TOZDU4h9Mk7-nuKZtsjsckFA6KD0vH7kpie81Fv9lFUekl_vsMZb9_5OlvRE9j2TfqSbpPZtkHZQK2UcuJsfU26h7fSdTb_2hkbL6wVflQRXB76fekq5Tf7Pb_Qc) | [Open the whole flow in Diagramforce](https://diagramforce.com/#diagram=v2.zVz9buS2EX8VZlFcr-16IWm_3eSAjX1ODnHuAtuXQxEYgrzieoVopYWotc89-AH6Hu0z9P8-Sp-kMyQlURKlpbzZoEAuF1MkZ-Y3nxzS-dJ76J3a_Z4Hf_XsgTMdWL1-7w38AEiy3WaLgpCbdULZOg59sghpkjLyGKRrkq4p_JFf-iShYEcBaJoAfIRuvCAky7UX3VMGW6J0qzB-hP-UaP-IKslE_Q6ZOuud_iJYc12WgmXKdf5qcAFLr-XQFud-7p1OrHm_99Q7HVsgCMPBx96pY1v93hoGJzD4d_jZsiwhULbcp2AhqCqgFeL4ck39XUjh04MX7ijXThA-kf_8m6ySeEMcyxmdWPMTy76xrFP-zwB2_Qv8sQBDscu3uyD0aXLztFU3ugzu12kEwiL_ckq-5MyLHjzGYShWLD7efHAvF3_78PHGPVu8_3lx3Xu-BZmF7_HtYdIujS-9XYScXwhQ0yS4v5f0C5l8-AJWsArud4mwSbBg-Y1wKTk3CPkZWGHi5pp2f0aGWFkDC8aC-4hHnkINw8mIq8G2rYmRIjglxaZySrSNjVf5SrS7fIL4TpZxGII_g4QD8tZbrkmQUiExgWk7oMJoCoOMxI9RYbVsADt7uVTvUrpBH67ufkU38QNdhCH58lXl23MOoADHRQ24EMGWAiVj9IZTMzMWuxAkQ15LOn-S4OlZQOSuQXrEzUP_JdJYSIqbpDG5o2QrpgOQ6PbU1wPD3f-mMDUiufnyVfVLoULJSB2oXAldYBpbTieYVCK0gTgCdE6XoZcoAY08CN0DPMt4s-XfYo7hEnLDH5lEigdIMyta-D4ZW38luvFpw_isaXysH583zJ83zLdlCKsa8McIfMVALxP7EPPlVHTGm5E3Mt0dTj6C4XImCrM9W9Plr-4qTtwzMIAKOGA-AcP4Wk9Po5FhWMT9CexPsv2pluqrbJSRYAW59km1RG6cjNDPAUshEn4OBHaYeXE2z7aIULxLwaopQvO9xwTFPnkf57SrWTKfpeSqM_CLXUpdpVQYCPoBsAADT4JgnvGU_bM9YmAveQwYWEOEnhb5Ae4DVvF8W0YeVyIpOWEv_nnIcIazDgpAMqREhrawoCij4B0g91ICCNJkA7UoeVwHy3U1svAqiVsxgLVj1OeqT9fwE2JYUZIMolDoFW7cJ9xCiwGN2nTrFPTl5zPpO8hKFKck2oVhrrQ6ke664072EuU59sTpoDxOp0l7GiZE5Jd6kv4kAw3qIaFQpgvFeDUvA7XSiJcUO4b40s9LSn3G_Q3KtYfAh6W50gfkE073xNJsrqcW0J6orTHTxBHUnxl54CpLO2QNbkgDxJ3cw7mHBBHEQKhNEuQgToqJfkxZ9McUFjxQHiR4SIBKNCPDS3iQFg6CXohL11CrYmAtm2nFDhd3QAzjithLHAf6EvdFCBz7T-KzLohoVysGdRFEvvsWGXIh4H3PGXLlkSMPKWkCzvPhirxjH6Tc3_Cx3GAbmOlktfUIfxnHW42BzqcjM_tUY7oSyXFbxjUodFcN5QNewWfF7RVd0QTP7W3RVwP8Wb6DSfjOkTwPktqqiyBhWEnTDabf0JM_KOA1FXYNCNqzuVl8rtVytSKuAqbwMtULW-AUtidXlOtDIzQb1x8GZgtbCrQFRxdBCOFMB_NkaGapSJFkFOsFdAtDr7LVBd4iFeqrZpkHeUiT-zWrp1K8inNtFshPe8tdkshyz23ikPz3H_-Egg-9TzH5Z1MFNxz9cP4PlG55OlCmH8JRof7rGFJWscA9pwwSto_NqgYDwBU69U8nZmUorle0TkoU6T6WXmU71M5Rfj5tANtT1UZCcFsCNTuUIIrB8HzE0hO-XrEp4m231EsYWaHzHM-hv3zVtEOheC7q3ZOyqhAzn3QZbIJUmWLX3Fub8Tp7uGMNrQ4enuV9QbRIxnQvW7mf12qKdQxpVbg15mtOAgsUpbrwIhEOhHvUquJAfEaTaEl9PDMqoSRnbU9Q0Eo08KqHw28058Jnsnh_Tl6yJY8W4Or_UrtHrEPcaRC3a_z5vxK-cIFPXpC631IosrEUqZUkZTfAyZoztj0zOyXI5dSILJr5Tx4czVhxhsajANbdcF6ABbI5tJGn7NymEy9inuxGXoEXQOb3yR2nBXkwDNFlcIGkS9Reu1gHs5dIGsoBsvF-pYyfHMIQSnF0i0dgnt-qMCkJblF0eYlD4hWRwlaNbM_0zH68FUQZYpMfuaSsSWH8jCIU36opZ-iIIOXMRwepqkzwd9ARJ1hSkThg_CaKsrspyu6kqL3etMhiTdWfhrbhqaZuwNkZp9GlrmiaBPQBSwIv9UBT5Dy4D1LIFJ8AN5pq2lnYKhEphnf3ONfvvQ0Pc4JOmYyYIe9CtDOqWH_YpTBJQZWlMRpELNIRDSl2E8nrJMtCwBDD0k1zhvo65pu9eS6dKBW7dUEe932cBqunPfrIvWbkGDYRhbVKCwXYcjK0lYlX-VdWtEBwPYNiBm06wpnBUpihbITnXY4QygC0TPCDRKMivu9ZJX3V1NQ0q6oqNIlzugoinufPwZLCeEsTTkyTNZtnF_nzbsew_8PeRg-VC7xsm8qMYinv_eAdXqhZVXwsFlTzbWlZLe9ql_Gcqj-ZKEUBau69ojVlQaldkt_bvis1ZtG2eTXifgStuu_Ola1f7C16-9N7jOuCAK5d9pC3ka-4x9wSle94qnYQ7EbvwNXl7Z227UfycsMpdyjM9l_4vugXSyXvu0mxX3iTwvvVksYrQZf6p3jdKVJi6cKk1mI2uCn5huy5IiGvwXd9vMnBQn_vRaAGoS43gTlOHW8CBU7VdoVEC8sF3fVYAuXEttQUNUBQt9HXQZRSQORNn9Oq7VsGRW1Xiybw3oZ5ninG41n3hnlORMEE0jCc7eQV6HXowWzeluZtb34hJwqgrE2dpY2BrvFbIZPFDRFImHhn0ZC7yBs4S8ql4tTKyA0PYLcqaNfozm_x1Unl1QiMZ8O5DQ0tAdZkbvh2hOKJWe5SSm78nYt4Y1TNaOVPVUiusrCrBl1s1Hu-D0bB-oTtlmuMmx652_n3UBjFjxHYDDbuIV7C8DXgzcAgl5RnXgWQ72gq7ecnvNtgaCyAUKVEh1nARSxaxtVuQjmmNkMDm0iVFaSIIBWLN1b8mkl-ER9WvIWBvoIoQoRR0n7RZqgjlu6SSIWLl_y8hbrx0uUaS_aEC8QttYJHGQm3CC6sAypT2zJGpYwHKRPUY1OKeAVKpTnvfH5Eb1Lx4J2v3FnLFC72pRTTeFnaGzwHgQ1tNMLORoZ3b4IKyagQQaWqvx-9bam-aFfKL3_AdzwYU28H2cZctFyp8lpKLRF-CkL0UOBuOEbutvAzf4BXvsDOE7wjgua4dEU_H3E5ecXt4di3-K8V7PHgJa9PTu7uT5b86Ra-XLjKhyOo807uwG5ogh8-QZiBDUJce1Ohf4EhqN_7MwxPLHxwV2yeArcnjGIfy0ueoB56rorrGImLbxzJcGJxmmroG09kmVG6Fbed8TGErnJxkOBDI8Ebbrxz255ZWvmns2PI38DMQTCMjGCo39rnZ_zRXIvAyDoGAnU-DhJ-bCR80z1zXiyNZGHvlF4X2LPJMSBo4uYgICZmQFTqrjwKTGW1OBn_DlGgysVBgk_Nwh9debswJR_EKjUATC2t6Mcx_zofBwk_66D12gOIDIGxbWut_zghsIGZg2CYG8GgvDbLGwb2WJPwZ9NjCK6Qf5Gwq7u8smHyNxIGl0H0q5SWV1_5w_7iwfwW739P-V_AXJrGm9Kj__3XHuoGabztqQw5xgx1o6NhtDtzQ2PmXsZQ7SVmGzMjc2Za99Uw0nK4q3HU7_3M6-_PeHSRB7uRhXxi-TuZ5yO3Cu9jY94NWWkQovVE1gbupBODxmS0Vqg9QLUxN-1ghns317FkYH0zcx7MbK7x1zI0FnfJLc6TcVAEw4s44b-XgfHtts9_E-iHIPLhC9709xTW5-asm_DU6Mj1t7xtgNpWR39u317DVbVf3ObKmeNCCe9IX3ZsZUh1Zts8ibSx0Mqx2lVtRdE5Oora34Bp5ck8bezfvIUjY4xGvydG2S9adLS2aaO1jV9gbU3QaHhvedTVJkLuHeP5pJL8-FBJhElngziSACpT0xdZqU69vx2q0y6omqckQ240crQ-TWyF1zzrGNPQ8Gesbsc83XQ3vqZnfb95Knfsjjo34awxoWt-vaMV4q65aM_--85a5XdLJvHWccaZWw2Hs2JIdStn-LITWTM3Onwbn420AtwhkRkRaCpBtLelrZx1TFJ7CTRwVrqSbNN4rt7JOK_nhuNiqKTxSSfmG3noEp5CukrL-TTjbjobSYbnVsOIPXcqNjs9PvzmomiwH42sxqEXCTw7eqgxl1cTXSaW1Tj0Innnh2evBP_PCXvPvTXpppbCU7805MycTJvjphHbshxMarq8t-DvLC89lmIwES1FP0AR8U26DdDtSYdD66BTeR2R4glTW3CZZb8BgrL1S0PObFLtBfGhFyEwdKy9CNjH64oVz8W6NcHmY7UJdvv8_D8)

All percentage thresholds live in [one element of the flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_percentage_threshold_all_cards.htm\&type=5):

1. Open your Consumption Threshold Alerts flow and click the **Assign Thresholds** element.
2. In **Set Variable Values**, click **Add Assignment**.
3. Select `ThresholdValues` as the Variable, `Add` as the Operator, and enter the threshold as an integer (`10` for 10%).
4. Repeat for every threshold you need, then **Save**. **Activate** now, or after the last change you make.

To remove a threshold, use the trash icon at the end of its row.

Keep `100`, even though it repeats daily on a pre-purchased card. No other alert tells you that a card went past its entitlement. Cut the noise by sending it to the right person with [Custom Alert Recipients](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-alert-recipients).

Adding `10`, `20`, `30` and `40` to the defaults gives you an alert at every 10% up to the halfway point. Is four more emails per card too many? With a steady burn on a 12-month contract, they come roughly every five weeks in the first half of the year - about how often someone should look at consumption anyway.

These thresholds apply to every card with an entitlement, through the **Percentage Threshold** outcome of **Check Card Conditions**, and your Flex Credits and storage cards get them too.

Cards without an entitlement take the default **Units Threshold** outcome instead. It sets the alert type to credits but assigns no thresholds, and those cards never alert until you add your own after **Assign Type (Units)**, the same way as in step 5 of the next section.

### Credit Thresholds for Specific Cards

Need different thresholds for specific cards? You can [give those cards their own thresholds](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_threshold_specific_card.htm\&type=5), either as percentages or as credit amounts. The latter helps when your budget is set in credits - you can then get an alert at, for example, 1, 2 and 3 million credits.

First, find the card definition developer name (it often differs from the name on the card). On the Consumption Cards tab, click **View Consumption Details** on the card and read the `c__card` parameter from the URL:

```text title="PlatformServicesCard is the developer name of the Data Services Credits card"
https://myorg.lightning.force.com/standard-ConsumptionCards?c__view=cardDetail&c__card=PlatformServicesCard&c__env=Production&c__model=PrePurchased
```

On a contract without a Data Services Credits card, [Data 360 usage bills to Flex Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5), on the card with the developer name `FlexCredits`. It also carries Agentforce and other Flex usage, and a threshold on it covers all of them.

Not sure which card your contract has? [Data 360 Licensing](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#who-gets-which-credit-card) tells you where to look.

Then add a branch for that card:

1. Open the **Check Card Conditions** decision and add a new outcome named after the card, for example `Data 360 Card`. Keep the existing outcomes.
2. In **Outcome Order**, drag the new outcome to the top, so it takes priority over the existing ones. The default outcome always stays last.
3. Add the condition: Resource `Current Item from Loop Cards > cardDefinitionDeveloperName`, Operator `Equals`, and as Value the developer name from `c__card`, for example `PlatformServicesCard`.
4. Under the new outcome, add an **Assignment** that sets `AlertTriggerType` Equals `AlertTriggerType_ThresholdUnits` for credits, or `AlertTriggerType_ThresholdPercent` for percentages.
5. Right below it, add a second **Assignment** with one `ThresholdValues` Add row per threshold, as an integer: `60` for 60% on a percentage branch, or `1000000` for one million credits on a credits branch.
6. **Save**. **Activate** now, or after the last change you make.

For more cards with the same thresholds, add a condition per card in step 3 and set the requirement to **Any Condition Is Met (OR)**. Cards that need different thresholds each need their own outcome. Repeat steps 1 to 5 for each of them.

![Part of the Consumption Threshold Alerts flow: the changed Check Card Conditions decision now has a Data 360 Card outcome first, with the added Assign Card Type and Assign Card Thresholds, next to the Percentage Threshold and Units Threshold paths. All three meet at Find Exceeded Thresholds.](https://mateuszdabrowski.pl/img/article/article-image-d360-alerts-single-card-light.webp)

Diagram: the Data 360 Card outcome comes first, so that card gets its own thresholds and skips the Percentage Threshold path. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zVjtTuNGFH2Vu65EoQqRncT5aosEIVRVt9UK6PZHtYpMPCEWjic7M0mWojxA36NP1ifpvePPxB84UKoKCch45t5zzzlzZ5wnY20MrYbh4B_DarZ6TdNoGGf4AZmUq8WSCoHbuWByzn0Xzn0mlBzCVDDXU6DiBxJmXIADEmn0GUyJvoYuaebzDf4bUfwz6RDX9wMhGRnD30M8I-RBTJJck4-Ov2IyCuPOmlcY6VxK7z7Q3m8YS1r_xRi2TbNhPBpD28SKJA1ujGHLwsE5DnZx8A_8bNKsszhPpqYkD6sCcZSsVHOWrg6fw5T7PvoJyWrC2JnOwVNMaBcATlthFskUDkrgmyBDWxMjO0lNPyq2IA_tR79mC75m574PT-_2nm1RxZC-kJrJ7eOSTXAHTUOO6nLXtjq1yAuDAGWB4yjNScRdMQIi7oYpTZtD9gElvPt7hkRSEMXhjsEynI48kuuYW8yLdt9tuFojiNA8vdt_kioYAcnzlGhwAEudTvcglrI5WElu4ueSTX1HsNQYsA6VR3amfLHUz7imkLbW1zIiSm_Peh46d12wzW-haLxXMt4vG7eLxwcl8wcl8y3TLLTvrwHulBqy2PYrzKuTFFk3zl7LuCua_Aa21SBS0155gTsZf5ky5jK31LujpAtdeT42oKIe2evXoooSQpwwb-QKPEfx6szhoOaOKnFv6HSYOxJYFI9YTBvqNZsxQXeVvKn1vAAPIpxGRE9XQkS8T8oQwt9__oXMjxBI5ojbYiiX4dWBznA8j3x9AsYQ8KFGiYMlDZjm_8TYEjZzlp3-GkTbT7H6ozmbPkxowmSU1rsjPXYQT4ZQ9yW3-q165yJlAcoCO1lYBYKj-JnWNBoP5UY6mVjgXQw58fBE3Ott4JBFaDd4ElYSTUY3CDXHT2QS8gBfKWx-TIb3JQfaXVPDa0DU1PHek1qzAXrPpAMFku6EgWPHRSUaMPOE1IdYrNooVA1INpgJvoD3nC_1IglnGt8lm3mBLveSrZnP8QD7xVkwGH9e4eUGPviOwnoWN0ysPbw109LEKEXoM9mjx6OopxA_AVcQrHw_CZEvNV7NcZuJjSexwwU8I8oJ-qlh3HHhMnGjHn2a63KlGC12yBwX9Osah78a9_t96xzHf0N_NG00jxL8gV06cu4Igdf9odGCjrFFB004dq8LHTVevnbE8elpgDe90zDdSRjJKohDRW2TI8B1Q4tRK6zT_l_U_bX0UYajMCtzh3Q_k7pF7TT5nCdrdPfv4Zm2Dsfh9VmeAIZ_9upi7Mt2Fyq-J1prPBjbFyHV7SLJAnpRejvNDrlP2S-6ToXK7Z81kX5YXOEdQ_AN3S4z7aeGpkWBvvMCxVCjs4bOlYv7v5YpaqUTKxXng4f9RBPdtonoJX7WL6t7bTIj26ClZWvtHChWy9aytUi2tNhZAvfu_nTqBGtHX7ZyHFAonxbcFiS-wvBI0jf4qGvSm2kaVSHUU8mowTniEbtbrtZWrVpLmnFyiFrdopp7_QNrLlUuW34Jllex0K7FQv48SbZq3y4ioGO-BQF5GC-qfXaXGF1GX-Y033vBQ1S87ivJdyKlb_xLLigC_UHISvHFztcnZVei7DLFl0YWVas-qhrRC0DtH6E5MA3jo74NobIdM1K21yWIOGLZ6cinwnaWqaVdu5YqUJU1ZFt9QSXV-DpvznXh1x1V8tv1KXs2dgWgStoycLr_JUPxW_VhjuxmHZmB3nuB-cpoKQBe8XpbhT_eP3bHjPDHFdHIszuqf7A93qikDKbBiyxbJPa_R3O3mmb82f4D) | [Open the whole flow in Diagramforce](https://diagramforce.com/#diagram=v2.zVz9buS2EX8VZlFcr-16IWm_3eSAjX1ODnHuAtuXQxEYgrzieoVopYWotc89-AH6Hu0z9P8-Sp-kMyQlURKlpbzZoEAuF1MkZ-Y3nxzS-dJ76J3a_Z4Hf_XsgTMdWL1-7w38AEiy3WaLgpCbdULZOg59sghpkjLyGKRrkq4p_JFf-iShYEcBaJoAfIRuvCAky7UX3VMGW6J0qzB-hP-UaP-IKslE_Q6ZOuud_iJYc12WgmXKdf5qcAFLr-XQFud-7p1OrHm_99Q7HVsgCMPBx96pY1v93hoGJzD4d_jZsiwhULbcp2AhqCqgFeL4ck39XUjh04MX7ijXThA-kf_8m6ySeEMcyxmdWPMTy76xrFP-zwB2_Qv8sQBDscu3uyD0aXLztFU3ugzu12kEwiL_ckq-5MyLHjzGYShWLD7efHAvF3_78PHGPVu8_3lx3Xu-BZmF7_HtYdIujS-9XYScXwhQ0yS4v5f0C5l8-AJWsArud4mwSbBg-Y1wKTk3CPkZWGHi5pp2f0aGWFkDC8aC-4hHnkINw8mIq8G2rYmRIjglxaZySrSNjVf5SrS7fIL4TpZxGII_g4QD8tZbrkmQUiExgWk7oMJoCoOMxI9RYbVsADt7uVTvUrpBH67ufkU38QNdhCH58lXl23MOoADHRQ24EMGWAiVj9IZTMzMWuxAkQ15LOn-S4OlZQOSuQXrEzUP_JdJYSIqbpDG5o2QrpgOQ6PbU1wPD3f-mMDUiufnyVfVLoULJSB2oXAldYBpbTieYVCK0gTgCdE6XoZcoAY08CN0DPMt4s-XfYo7hEnLDH5lEigdIMyta-D4ZW38luvFpw_isaXysH583zJ83zLdlCKsa8McIfMVALxP7EPPlVHTGm5E3Mt0dTj6C4XImCrM9W9Plr-4qTtwzMIAKOGA-AcP4Wk9Po5FhWMT9CexPsv2pluqrbJSRYAW59km1RG6cjNDPAUshEn4OBHaYeXE2z7aIULxLwaopQvO9xwTFPnkf57SrWTKfpeSqM_CLXUpdpVQYCPoBsAADT4JgnvGU_bM9YmAveQwYWEOEnhb5Ae4DVvF8W0YeVyIpOWEv_nnIcIazDgpAMqREhrawoCij4B0g91ICCNJkA7UoeVwHy3U1svAqiVsxgLVj1OeqT9fwE2JYUZIMolDoFW7cJ9xCiwGN2nTrFPTl5zPpO8hKFKck2oVhrrQ6ke664072EuU59sTpoDxOp0l7GiZE5Jd6kv4kAw3qIaFQpgvFeDUvA7XSiJcUO4b40s9LSn3G_Q3KtYfAh6W50gfkE073xNJsrqcW0J6orTHTxBHUnxl54CpLO2QNbkgDxJ3cw7mHBBHEQKhNEuQgToqJfkxZ9McUFjxQHiR4SIBKNCPDS3iQFg6CXohL11CrYmAtm2nFDhd3QAzjithLHAf6EvdFCBz7T-KzLohoVysGdRFEvvsWGXIh4H3PGXLlkSMPKWkCzvPhirxjH6Tc3_Cx3GAbmOlktfUIfxnHW42BzqcjM_tUY7oSyXFbxjUodFcN5QNewWfF7RVd0QTP7W3RVwP8Wb6DSfjOkTwPktqqiyBhWEnTDabf0JM_KOA1FXYNCNqzuVl8rtVytSKuAqbwMtULW-AUtidXlOtDIzQb1x8GZgtbCrQFRxdBCOFMB_NkaGapSJFkFOsFdAtDr7LVBd4iFeqrZpkHeUiT-zWrp1K8inNtFshPe8tdkshyz23ikPz3H_-Egg-9TzH5Z1MFNxz9cP4PlG55OlCmH8JRof7rGFJWscA9pwwSto_NqgYDwBU69U8nZmUorle0TkoU6T6WXmU71M5Rfj5tANtT1UZCcFsCNTuUIIrB8HzE0hO-XrEp4m231EsYWaHzHM-hv3zVtEOheC7q3ZOyqhAzn3QZbIJUmWLX3Fub8Tp7uGMNrQ4enuV9QbRIxnQvW7mf12qKdQxpVbg15mtOAgsUpbrwIhEOhHvUquJAfEaTaEl9PDMqoSRnbU9Q0Eo08KqHw28058Jnsnh_Tl6yJY8W4Or_UrtHrEPcaRC3a_z5vxK-cIFPXpC631IosrEUqZUkZTfAyZoztj0zOyXI5dSILJr5Tx4czVhxhsajANbdcF6ABbI5tJGn7NymEy9inuxGXoEXQOb3yR2nBXkwDNFlcIGkS9Reu1gHs5dIGsoBsvF-pYyfHMIQSnF0i0dgnt-qMCkJblF0eYlD4hWRwlaNbM_0zH68FUQZYpMfuaSsSWH8jCIU36opZ-iIIOXMRwepqkzwd9ARJ1hSkThg_CaKsrspyu6kqL3etMhiTdWfhrbhqaZuwNkZp9GlrmiaBPQBSwIv9UBT5Dy4D1LIFJ8AN5pq2lnYKhEphnf3ONfvvQ0Pc4JOmYyYIe9CtDOqWH_YpTBJQZWlMRpELNIRDSl2E8nrJMtCwBDD0k1zhvo65pu9eS6dKBW7dUEe932cBqunPfrIvWbkGDYRhbVKCwXYcjK0lYlX-VdWtEBwPYNiBm06wpnBUpihbITnXY4QygC0TPCDRKMivu9ZJX3V1NQ0q6oqNIlzugoinufPwZLCeEsTTkyTNZtnF_nzbsew_8PeRg-VC7xsm8qMYinv_eAdXqhZVXwsFlTzbWlZLe9ql_Gcqj-ZKEUBau69ojVlQaldkt_bvis1ZtG2eTXifgStuu_Ola1f7C16-9N7jOuCAK5d9pC3ka-4x9wSle94qnYQ7EbvwNXl7Z227UfycsMpdyjM9l_4vugXSyXvu0mxX3iTwvvVksYrQZf6p3jdKVJi6cKk1mI2uCn5huy5IiGvwXd9vMnBQn_vRaAGoS43gTlOHW8CBU7VdoVEC8sF3fVYAuXEttQUNUBQt9HXQZRSQORNn9Oq7VsGRW1Xiybw3oZ5ninG41n3hnlORMEE0jCc7eQV6HXowWzeluZtb34hJwqgrE2dpY2BrvFbIZPFDRFImHhn0ZC7yBs4S8ql4tTKyA0PYLcqaNfozm_x1Unl1QiMZ8O5DQ0tAdZkbvh2hOKJWe5SSm78nYt4Y1TNaOVPVUiusrCrBl1s1Hu-D0bB-oTtlmuMmx652_n3UBjFjxHYDDbuIV7C8DXgzcAgl5RnXgWQ72gq7ecnvNtgaCyAUKVEh1nARSxaxtVuQjmmNkMDm0iVFaSIIBWLN1b8mkl-ER9WvIWBvoIoQoRR0n7RZqgjlu6SSIWLl_y8hbrx0uUaS_aEC8QttYJHGQm3CC6sAypT2zJGpYwHKRPUY1OKeAVKpTnvfH5Eb1Lx4J2v3FnLFC72pRTTeFnaGzwHgQ1tNMLORoZ3b4IKyagQQaWqvx-9bam-aFfKL3_AdzwYU28H2cZctFyp8lpKLRF-CkL0UOBuOEbutvAzf4BXvsDOE7wjgua4dEU_H3E5ecXt4di3-K8V7PHgJa9PTu7uT5b86Ra-XLjKhyOo807uwG5ogh8-QZiBDUJce1Ohf4EhqN_7MwxPLHxwV2yeArcnjGIfy0ueoB56rorrGImLbxzJcGJxmmroG09kmVG6Fbed8TGErnJxkOBDI8Ebbrxz255ZWvmns2PI38DMQTCMjGCo39rnZ_zRXIvAyDoGAnU-DhJ-bCR80z1zXiyNZGHvlF4X2LPJMSBo4uYgICZmQFTqrjwKTGW1OBn_DlGgysVBgk_Nwh9debswJR_EKjUATC2t6Mcx_zofBwk_66D12gOIDIGxbWut_zghsIGZg2CYG8GgvDbLGwb2WJPwZ9NjCK6Qf5Gwq7u8smHyNxIGl0H0q5SWV1_5w_7iwfwW739P-V_AXJrGm9Kj__3XHuoGabztqQw5xgx1o6NhtDtzQ2PmXsZQ7SVmGzMjc2Za99Uw0nK4q3HU7_3M6-_PeHSRB7uRhXxi-TuZ5yO3Cu9jY94NWWkQovVE1gbupBODxmS0Vqg9QLUxN-1ghns317FkYH0zcx7MbK7x1zI0FnfJLc6TcVAEw4s44b-XgfHtts9_E-iHIPLhC9709xTW5-asm_DU6Mj1t7xtgNpWR39u317DVbVf3ObKmeNCCe9IX3ZsZUh1Zts8ibSx0Mqx2lVtRdE5Oora34Bp5ck8bezfvIUjY4xGvydG2S9adLS2aaO1jV9gbU3QaHhvedTVJkLuHeP5pJL8-FBJhElngziSACpT0xdZqU69vx2q0y6omqckQ240crQ-TWyF1zzrGNPQ8Gesbsc83XQ3vqZnfb95Knfsjjo34awxoWt-vaMV4q65aM_--85a5XdLJvHWccaZWw2Hs2JIdStn-LITWTM3Onwbn420AtwhkRkRaCpBtLelrZx1TFJ7CTRwVrqSbNN4rt7JOK_nhuNiqKTxSSfmG3noEp5CukrL-TTjbjobSYbnVsOIPXcqNjs9PvzmomiwH42sxqEXCTw7eqgxl1cTXSaW1Tj0Innnh2evBP_PCXvPvTXpppbCU7805MycTJvjphHbshxMarq8t-DvLC89lmIwES1FP0AR8U26DdDtSYdD66BTeR2R4glTW3CZZb8BgrL1S0PObFLtBfGhFyEwdKy9CNjH64oVz8W6NcHmY7UJdvv8_D8)

> **Note: You Should Know**
>
> A decision runs only the first outcome that matches, and the cards on your branch skip the **Percentage Threshold** outcome and its thresholds, including 100%. To keep that alert, add your full entitlement as the last threshold on your branch (`100` on a percentage branch, or the entitlement in credits on a credits branch).
>
> Only the percentage one repeats daily past the entitlement on a pre-purchased card, like the default. The credits one fires once.
>
> If you also run the [burn plan flow](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#data-360-credit-burn-plan-alerts) on a card, keep that card on percentage thresholds here. The template's repeat check also counts the burn plan's credits alerts, and a credits threshold at or below one of them stays silent. Percentage thresholds are a different alert type, and the burn plan never blocks them.

### Custom Alert Recipients

The template collects every user with the System Administrator profile and passes their IDs to the **Create Alert and Notify** element. You can [replace them](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_who_gets_threshold_alerts.htm\&type=5) with the users of a permission set or a public group:

1. Below the **Has Cards** outcome, add a **Get Records** on **Permission Set** called `Get Alert Permission Set`. Filter it on `API Name` Equals your permission set's API name, for example `Consumption_Alerts`, and store only the first record. Pick `API Name` (`Permission Set Name` is the label and won't match).
2. Below it, add a **Get Records** on **Permission Set Assignment** called `Get Permission Set Assignments`. Filter it on `Permission Set ID` Equals `Permission Set from Get Alert Permission Set > Permission Set ID`, and store all records.
3. Below it, add a **Transform** called `Collect Assignee IDs`. In **Map Your Data**, add `Get Permission Set Assignments` as **Source Data** and a new Text collection as **Target Data**, then connect `AssigneeId` to it.
4. In **Create Alert and Notify**, replace the **Recipient IDs** value with `Collect Assignee IDs`.
5. Delete the old steps from the bottom up (each one uses the one above it): **Collect User IDs**, then **Get Users**, then **Get System Administrator Profile**.
6. **Save**. **Activate** now, or after the last change you make.

![Part of the Consumption Threshold Alerts flow: under the Has Cards outcome of Check for Cards, the added Get Alert Permission Set, Get Permission Set Assignments and Collect Assignee IDs lead into the Cards loop. Beside them, the deleted Get System Administrator Profile, Get Users and Collect User IDs. The No Cards outcome ends the flow.](https://mateuszdabrowski.pl/img/article/article-image-d360-alerts-recipients-light.webp)

Diagram: three new steps replace the System Administrator steps on their left. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Vj_b-I2FP9XvGyq2gkioIRyaKvUFnpD6k2nttt-uDtFLnGK1SRGtqFlJ_73vReTxIHAhdsqdTrpaF78vn3ex-_Z-eosnEG74VD4cdpu58xtOQ3nHB4ASTWPZ5gIuZ9KpqYiCshFxKRWA0Lxl0gG1OFQXAVKGH8YiWf4c43nBwQ9S-Y9ur1yBp-M86spmzz5oZD-FUCd6Qehew0mhmBXIYINZ4ZqL86g22o1nKUz8FoQtULhszPotEE4BWEPhH_DcwtXnWfmCZgnmXlW6fQokyrCQ0KTJZlYeU9wFWEvXGmXjF64JnrKCCaJq9PEXDAi5noiYobV_40q47FBfhe574ABKZEdkHxkr4J3CxrN09hEPJtr5lu4u8Y_hxBAsDQOoWrGiGU_syEgPPnMFSPHicBMAo521Imz-oJqKfDbcN8IMbOgPs2gPuvXw9pG2MIVzSoiFkymsG0Bi9BNRBTBPgTZLQuZxJa0D4sKLK9yC3XAzNEbcrmldc2l0oRrFhMtSETXDxZ4vs-SwG-X4RslgYWe5xn02v2OhV57J3qonZl_z7Sf7jAfWmDMFe4B_47psj9YdcsmwsCxWbSy291FAyNmM5PCFTGuhGmNA6d4Y16EPNLQmpF7NGbkV2LBa-KuKtAt03OZ2DRNN1GKdUz1ZAqdAjsJJEREEi0B7obzAE9M3ullhAoP0HpAn2JWl_jfLQh_7IzejbxLkP8F6UPOWoonNqRqSqWEkTRwEpwMK8jcF5I_XqYmM-0FlcfNZgIdqml8nRhD7QpDyTyKVnaNytXxL-DPxyS2-mCdSp22u7UrVa4RKTusrlexplS50ppxAEX8-sMu2rnjYOW85Vqs9_66AIz54-FGBe4lTRQ0_LiiAN1ur15_M15I5oUYL5s8_0BnFscNqruJ8umnEZ1Mx9BevriZYYT77ZP_bqn8iyDmif9RCiAWq8F57_DmBG6wEaeeYP5KCsdXUnhke6I5Mu9UOnZmRkyeuZ6mggR712enyr772Sntp9ziVuer0v5Pet96PF1zFsHol4wGlvI4yBfcgUNmv4PWgLZZxJBf5Fhm8zQgcNowdNwCy_0lREfnq5MK4gVAAlZBvWGv63U9w5iO61WRr0-8V-HeHwqrUJtvh7TYzDTbcJWTiUYRmaOwoFIlRzPCcSwInN2EfHRtVqHhcks2ClYz3q6T6cSb9PomS254zLX1qg0p_zsKpbD8n2iTzQgMvN588L5vPKCD9Whg1X6PCrHKl5NQinh9QM5OskSEhmpuzTmTVsUeKdWj5I2VZn1vss_TH3kUOSnApx4CPIPn9AZdvjTlo9zrm8FSuha-66al6mCpikzDPNSHx-aEJguqMNC9GYCBCHXvN_xfwzuYuj-DuNfCG3NhXEO0TcXw8kXlEjbIVrqdWula17ucmL1ORbb9s9fI1nL_XcmGD3lZ1fp7invDk6d1tunuyT9LbN_LZ0KiKv5AkFqLuPTpYs9FydbUcK8FtT_TvZPubM8A2O1inOlnhUJSffKyEurUTqhmfDsy23u9qMhvf9SnB0Vd23dF7DuO4wdH3K1PnG97rIqzgmS1AvNej9HFl4XDCNyzCQz_Vv8A) | [Open the whole flow in Diagramforce](https://diagramforce.com/#diagram=v2.zVz9buS2EX8VZlFcr-16IWm_3eSAjX1ODnHuAtuXQxEYgrzieoVopYWotc89-AH6Hu0z9P8-Sp-kMyQlURKlpbzZoEAuF1MkZ-Y3nxzS-dJ76J3a_Z4Hf_XsgTMdWL1-7w38AEiy3WaLgpCbdULZOg59sghpkjLyGKRrkq4p_JFf-iShYEcBaJoAfIRuvCAky7UX3VMGW6J0qzB-hP-UaP-IKslE_Q6ZOuud_iJYc12WgmXKdf5qcAFLr-XQFud-7p1OrHm_99Q7HVsgCMPBx96pY1v93hoGJzD4d_jZsiwhULbcp2AhqCqgFeL4ck39XUjh04MX7ijXThA-kf_8m6ySeEMcyxmdWPMTy76xrFP-zwB2_Qv8sQBDscu3uyD0aXLztFU3ugzu12kEwiL_ckq-5MyLHjzGYShWLD7efHAvF3_78PHGPVu8_3lx3Xu-BZmF7_HtYdIujS-9XYScXwhQ0yS4v5f0C5l8-AJWsArud4mwSbBg-Y1wKTk3CPkZWGHi5pp2f0aGWFkDC8aC-4hHnkINw8mIq8G2rYmRIjglxaZySrSNjVf5SrS7fIL4TpZxGII_g4QD8tZbrkmQUiExgWk7oMJoCoOMxI9RYbVsADt7uVTvUrpBH67ufkU38QNdhCH58lXl23MOoADHRQ24EMGWAiVj9IZTMzMWuxAkQ15LOn-S4OlZQOSuQXrEzUP_JdJYSIqbpDG5o2QrpgOQ6PbU1wPD3f-mMDUiufnyVfVLoULJSB2oXAldYBpbTieYVCK0gTgCdE6XoZcoAY08CN0DPMt4s-XfYo7hEnLDH5lEigdIMyta-D4ZW38luvFpw_isaXysH583zJ83zLdlCKsa8McIfMVALxP7EPPlVHTGm5E3Mt0dTj6C4XImCrM9W9Plr-4qTtwzMIAKOGA-AcP4Wk9Po5FhWMT9CexPsv2pluqrbJSRYAW59km1RG6cjNDPAUshEn4OBHaYeXE2z7aIULxLwaopQvO9xwTFPnkf57SrWTKfpeSqM_CLXUpdpVQYCPoBsAADT4JgnvGU_bM9YmAveQwYWEOEnhb5Ae4DVvF8W0YeVyIpOWEv_nnIcIazDgpAMqREhrawoCij4B0g91ICCNJkA7UoeVwHy3U1svAqiVsxgLVj1OeqT9fwE2JYUZIMolDoFW7cJ9xCiwGN2nTrFPTl5zPpO8hKFKck2oVhrrQ6ke664072EuU59sTpoDxOp0l7GiZE5Jd6kv4kAw3qIaFQpgvFeDUvA7XSiJcUO4b40s9LSn3G_Q3KtYfAh6W50gfkE073xNJsrqcW0J6orTHTxBHUnxl54CpLO2QNbkgDxJ3cw7mHBBHEQKhNEuQgToqJfkxZ9McUFjxQHiR4SIBKNCPDS3iQFg6CXohL11CrYmAtm2nFDhd3QAzjithLHAf6EvdFCBz7T-KzLohoVysGdRFEvvsWGXIh4H3PGXLlkSMPKWkCzvPhirxjH6Tc3_Cx3GAbmOlktfUIfxnHW42BzqcjM_tUY7oSyXFbxjUodFcN5QNewWfF7RVd0QTP7W3RVwP8Wb6DSfjOkTwPktqqiyBhWEnTDabf0JM_KOA1FXYNCNqzuVl8rtVytSKuAqbwMtULW-AUtidXlOtDIzQb1x8GZgtbCrQFRxdBCOFMB_NkaGapSJFkFOsFdAtDr7LVBd4iFeqrZpkHeUiT-zWrp1K8inNtFshPe8tdkshyz23ikPz3H_-Egg-9TzH5Z1MFNxz9cP4PlG55OlCmH8JRof7rGFJWscA9pwwSto_NqgYDwBU69U8nZmUorle0TkoU6T6WXmU71M5Rfj5tANtT1UZCcFsCNTuUIIrB8HzE0hO-XrEp4m231EsYWaHzHM-hv3zVtEOheC7q3ZOyqhAzn3QZbIJUmWLX3Fub8Tp7uGMNrQ4enuV9QbRIxnQvW7mf12qKdQxpVbg15mtOAgsUpbrwIhEOhHvUquJAfEaTaEl9PDMqoSRnbU9Q0Eo08KqHw28058Jnsnh_Tl6yJY8W4Or_UrtHrEPcaRC3a_z5vxK-cIFPXpC631IosrEUqZUkZTfAyZoztj0zOyXI5dSILJr5Tx4czVhxhsajANbdcF6ABbI5tJGn7NymEy9inuxGXoEXQOb3yR2nBXkwDNFlcIGkS9Reu1gHs5dIGsoBsvF-pYyfHMIQSnF0i0dgnt-qMCkJblF0eYlD4hWRwlaNbM_0zH68FUQZYpMfuaSsSWH8jCIU36opZ-iIIOXMRwepqkzwd9ARJ1hSkThg_CaKsrspyu6kqL3etMhiTdWfhrbhqaZuwNkZp9GlrmiaBPQBSwIv9UBT5Dy4D1LIFJ8AN5pq2lnYKhEphnf3ONfvvQ0Pc4JOmYyYIe9CtDOqWH_YpTBJQZWlMRpELNIRDSl2E8nrJMtCwBDD0k1zhvo65pu9eS6dKBW7dUEe932cBqunPfrIvWbkGDYRhbVKCwXYcjK0lYlX-VdWtEBwPYNiBm06wpnBUpihbITnXY4QygC0TPCDRKMivu9ZJX3V1NQ0q6oqNIlzugoinufPwZLCeEsTTkyTNZtnF_nzbsew_8PeRg-VC7xsm8qMYinv_eAdXqhZVXwsFlTzbWlZLe9ql_Gcqj-ZKEUBau69ojVlQaldkt_bvis1ZtG2eTXifgStuu_Ola1f7C16-9N7jOuCAK5d9pC3ka-4x9wSle94qnYQ7EbvwNXl7Z227UfycsMpdyjM9l_4vugXSyXvu0mxX3iTwvvVksYrQZf6p3jdKVJi6cKk1mI2uCn5huy5IiGvwXd9vMnBQn_vRaAGoS43gTlOHW8CBU7VdoVEC8sF3fVYAuXEttQUNUBQt9HXQZRSQORNn9Oq7VsGRW1Xiybw3oZ5ninG41n3hnlORMEE0jCc7eQV6HXowWzeluZtb34hJwqgrE2dpY2BrvFbIZPFDRFImHhn0ZC7yBs4S8ql4tTKyA0PYLcqaNfozm_x1Unl1QiMZ8O5DQ0tAdZkbvh2hOKJWe5SSm78nYt4Y1TNaOVPVUiusrCrBl1s1Hu-D0bB-oTtlmuMmx652_n3UBjFjxHYDDbuIV7C8DXgzcAgl5RnXgWQ72gq7ecnvNtgaCyAUKVEh1nARSxaxtVuQjmmNkMDm0iVFaSIIBWLN1b8mkl-ER9WvIWBvoIoQoRR0n7RZqgjlu6SSIWLl_y8hbrx0uUaS_aEC8QttYJHGQm3CC6sAypT2zJGpYwHKRPUY1OKeAVKpTnvfH5Eb1Lx4J2v3FnLFC72pRTTeFnaGzwHgQ1tNMLORoZ3b4IKyagQQaWqvx-9bam-aFfKL3_AdzwYU28H2cZctFyp8lpKLRF-CkL0UOBuOEbutvAzf4BXvsDOE7wjgua4dEU_H3E5ecXt4di3-K8V7PHgJa9PTu7uT5b86Ra-XLjKhyOo807uwG5ogh8-QZiBDUJce1Ohf4EhqN_7MwxPLHxwV2yeArcnjGIfy0ueoB56rorrGImLbxzJcGJxmmroG09kmVG6Fbed8TGErnJxkOBDI8Ebbrxz255ZWvmns2PI38DMQTCMjGCo39rnZ_zRXIvAyDoGAnU-DhJ-bCR80z1zXiyNZGHvlF4X2LPJMSBo4uYgICZmQFTqrjwKTGW1OBn_DlGgysVBgk_Nwh9debswJR_EKjUATC2t6Mcx_zofBwk_66D12gOIDIGxbWut_zghsIGZg2CYG8GgvDbLGwb2WJPwZ9NjCK6Qf5Gwq7u8smHyNxIGl0H0q5SWV1_5w_7iwfwW739P-V_AXJrGm9Kj__3XHuoGabztqQw5xgx1o6NhtDtzQ2PmXsZQ7SVmGzMjc2Za99Uw0nK4q3HU7_3M6-_PeHSRB7uRhXxi-TuZ5yO3Cu9jY94NWWkQovVE1gbupBODxmS0Vqg9QLUxN-1ghns317FkYH0zcx7MbK7x1zI0FnfJLc6TcVAEw4s44b-XgfHtts9_E-iHIPLhC9709xTW5-asm_DU6Mj1t7xtgNpWR39u317DVbVf3ObKmeNCCe9IX3ZsZUh1Zts8ibSx0Mqx2lVtRdE5Oora34Bp5ck8bezfvIUjY4xGvydG2S9adLS2aaO1jV9gbU3QaHhvedTVJkLuHeP5pJL8-FBJhElngziSACpT0xdZqU69vx2q0y6omqckQ240crQ-TWyF1zzrGNPQ8Gesbsc83XQ3vqZnfb95Knfsjjo34awxoWt-vaMV4q65aM_--85a5XdLJvHWccaZWw2Hs2JIdStn-LITWTM3Onwbn420AtwhkRkRaCpBtLelrZx1TFJ7CTRwVrqSbNN4rt7JOK_nhuNiqKTxSSfmG3noEp5CukrL-TTjbjobSYbnVsOIPXcqNjs9PvzmomiwH42sxqEXCTw7eqgxl1cTXSaW1Tj0Innnh2evBP_PCXvPvTXpppbCU7805MycTJvjphHbshxMarq8t-DvLC89lmIwES1FP0AR8U26DdDtSYdD66BTeR2R4glTW3CZZb8BgrL1S0PObFLtBfGhFyEwdKy9CNjH64oVz8W6NcHmY7UJdvv8_D8)

The public group version follows the same pattern with **Group** (`DeveloperName`) and **Group Member** (`GroupId`), mapping `UserOrGroupId`.

> **Note: You Should Know**
>
> In both scenarios, only direct members get the alerts. Users in a nested public group get nothing, and so do users who have the permission set through a permission set group. For those, filter the assignments on `PermissionSetGroupId` instead.

I prefer the permission set, for example one called `Consumption Alerts` with the View Consumption permission in it. Assign it to the people who can act on consumption (like the platform team and the Data Cloud Architects). They get both the alerts and access to the Consumption Cards the alerts point to.

To keep the default alerts for every System Administrator and add just one more user, or someone without Salesforce access, insert a **Send Email** action after the alert, with the steps in [Custom Email Alerts](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-email-alerts). Unlike Recipient IDs, it takes any email address.

### Alert Notification Channels

Pick the channel by who has to act on the alert.

Out of the box, every alert reaches its recipients twice, as a Salesforce notification and as an email. Is that enough? Only if everyone who should know has a Salesforce user.

Both channels reach Salesforce users only, and a budget owner without one never hears about the alert. Everything else, from a Slack channel to a shared mailbox, takes an extra step in the flow.

| Channel                        | How You Get It                                                                                                                                                           | Reaches                                                                                                 | Keep in Mind                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Salesforce notification        | Built into the template                                                                                                                                                  | Recipients, in the notification bell on desktop and in the Salesforce mobile app                        | Turn desktop and mobile delivery on or off for the Consumption Alert type in **Setup > Notification Builder > Notification Delivery Settings**, where it sits in the Other section. Mobile push also needs [push notifications enabled](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm\&type=5) for the mobile app. |
| Email                          | Built into the template                                                                                                                                                  | Recipients' email addresses                                                                             | Sent from `Salesforce Consumption Alerts <noreply@salesforce.com>` when a card crosses a threshold, and daily once a pre-purchased card passes 100%.                                                                                                                                                                                                             |
| Slack                          | **Send Slack Message** action after the alert ([note below](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-email-alerts)) | Any channel in a connected workspace                                                                    | Needs your Slack workspace connected to Salesforce. Reaches everyone in the channel, regardless of whether they have a Salesforce user.                                                                                                                                                                                                                          |
| Email to any address           | **Send Email** action after the alert ([steps below](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-email-alerts))        | Any address, including budget owners without a Salesforce user, a shared mailbox or a distribution list | You write the subject and the body, for up to 150 recipients per email. The [burn plan flow](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#burn-plan-alert-flow) uses it to put the plan next to the consumption.                                                                                                       |
| Custom Salesforce notification | **Send Custom Notification** action with your own notification type                                                                                                      | Salesforce users, in the notification bell and the Salesforce mobile app, with your own title and text  | Needs a custom notification type created in Notification Builder first.                                                                                                                                                                                                                                                                                          |

My default is the built-in email and Salesforce notification for the people who can act on consumption (the Data Cloud Architects and the platform team, for example). The budget owner, product owners and managers responsible for the spend get the [burn plan email](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#data-360-credit-burn-plan-alerts) instead - it reaches any address.

A custom Salesforce notification adds little, because the built-in one already lands in the same spot. It is worth the extra type only if you want your own text there, for example the burn plan figures.

### Custom Email Alerts

The default setup with Recipient IDs reaches Salesforce users only. To also email people without a Salesforce user, a shared mailbox or a distribution list, add two elements after **Create Alert and Notify**:

1. A **Decision** called `Check Alert Created` with an outcome `Alert Created`, where `Outputs from Create Alert and Notify > Is Created` Equals `True`. Without it, the email would go out even when the action created no alert.
2. A **Send Email** action under that outcome, with the addresses as recipients, a subject and a body. The body can name the card with `{!Cards.cardDefinitionDeveloperName}` and the threshold with `{!Thresholds}`.
3. **Save**. **Activate** now, or after the last change you make.

Flow Builder warns on Send Email when the Automated Process User has no email address. In my tests, the email went out anyway from a scheduled run, but enter one in **Setup > Process Automation Settings** before you activate - the warning also covers the flow's error emails.

![Part of the Consumption Threshold Alerts flow: inside the Thresholds loop, after Wait and Create Alert and Notify on the Above Existing Alerts path, the added Check Alert Created decision leads to an added Send Email. Every path returns to the Thresholds loop.](https://mateuszdabrowski.pl/img/article/article-image-d360-alerts-email-light.webp)

Diagram: the email goes out only when Create Alert and Notify created an alert. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zVjpbttGEH6VDQu4SSEL1GlJaALIlt0aORzYbvIjMIgVuZQIr0h1l5SjBnqAPkhfrE_SmV3eImU6aYD8iaPlzvHNfHOQX4yNMem0DAp_jE67e9I2jZbxCn5AJGW0WiMQcrsUTC4D7pApZyKUE2JHwNUVYSvqcULVIcghBJcHD_DfOKRvMe4Jnt_Q8pkx-aTtp1oTUcdtX4D0myBYw8kab382Jr1uv2VsjcnABH8lHj4Yk27HbBlLOBzC4V_w2zRN7XdBKysfHMEB6pck2DBBwiUj7LPNmMMc-JFcbMNNO-AcGALwr5nLBBYLksHzHes8lrAKqh0GzEMKADyuApgogIcbyqOD8ruWlpp5okJIyJB4IVuRMCCcxj-M3R1KfUrV_hlRbgXC-t1bLJmwpvm0xLHNnLrweAhs3I9zZ9RtFGi0SZRNEgiibZLUJnvUq6NEB_vsyRC4EvOIPCwDyYgCTzxJmDIBwMHKUlsJl9RXubMjAZkJs9QlYvoxh0zX5_IMaly27YznqWtw5nh4ggUd27iEiFsHELWV97fCWyyYuN2uGXlJvjyblg53ZPpuRr5G5QcF7N-__wGtGW92TYn35VkN3F1KvdeMrSH4LC_2g4PPKuBsyex7LWqdZekrkH_GbE_qsJRJ3-v0G5FemdEsJwUz7JAPSPUZg3JbwWiSxHMJ8FfhQ4LbgsE0cIgLBKcklyBiQ8pURqDeJYkk9Pm4XUnFb5jIG6_QutrkI16nWjS5S7MLraTKqGAk8Pk2NQ9eqZJCwSWFuvNCrLUFjFeoJ6w_6JjoQSCyi07ApP9zCAIbBqC2-8UMWhAtSxpFWsKFisUqDaLQDlYMa246B2PkPNGlGdGK4z7l4LGz1Y-rOm-l9F4TrmSdajgQ_S0JBTDu6ppcyqsY90t1lpZLjTOJkQCj9-BBJ3vuByTrKC9ypP1IvdA6ZZB4Zp2pNGg3irTFWznKdsZdRdl-f9iIsrE4O2wPKfqeRpJpZuEUV4TE7ANro5BhC4b8rLyw2HoF9SVV7aZNriHNMMAcMldGgCOcYwpQQBsk-b1Ch1ALg4iN9oHqZEXvmVQk5hxYgeR4ANfVHiljHKjI9RaRULsW6ZDAJTHUMh8euZ5kjLpQofDkrYIr880lFysLlkMLVlLP3RbTNE1abjlRg5NRs96iAxQHBQZjaoUd9OEofSqzvoLykvmq-H286dkaOWSx0Do48BaDAaEXavHR6XhHV6r_K71npaGR3sKufuhWORPYM2bM9XxVCzO2YTxYM6GMVcyq-tvZ1JpHEpuqPPc3ypt9NaUbmahqqLih8gqp7GEmUJ5yBbG9aVcppiZZQa4wz2IJzNy7XNZyAoUeBLuit_ZwmjqyiEHvANYfkFXrcpZTfRWF6yhPe1jksWIDvTIxzvDNkjwXyabkEBgGoLGaf-1fA6Xw1S7f2KaOYxWmoZ4xj47jpGROOubTx3Fq40h7wJwJ9l2YARF2tYDccAq31dBTQxXxxs0nGYJJ_bSrxkrJTBJAHVFJXAFvRDVFTF7BZIlF9dIsya3K5F3LmAfCYeIm3HJUNwcqYIEh-FP85xoOf-qej88Hp3D-EZYVCE0ogns2o3JJhYD374nh42vwDgIEM81bnCqVifSGiufHxz6Q-VjbeqEVdSoU-RHnu3webxhOS3zRK6YPz5PjJH9jU6Vv1G_2CoEqSKKj0HfUi6V-dS83m-KjcpKuk4rI1wMuJtRxoM5giZCRvURKUzKPnAWD5vfgQ9_HRQWoDMc3wAAJ48tmqin-4CmKtyark2XnvccxoBDq3gBDvYbf6jNE_WqUJLBr6n24X9iHO6OhymAXM5ihdlO_54tjm_obKtHrg3BAAUfZ2wPOXMA9COAvcGVo4veIzFAIMI4lw3WKii20nL04dJvFoVTLaQPq6QY0KjSgTnfwRPwFMnQLoEuWvwlsrxFYmKE04iG50lL515-eWQW3b_5vcPdtfxPg_hOyu7eaJ6j7J50qkp-MvgvJq335qii487TMZfyRsv3G8-_jMKi-mn7rK3ycWgcCpfAP-BqGwarwKfDwl5q8cBisUfKNarg0BqmRXsDrwjm1l-gwtEx8hXgNeuEJfocxciC6jUE0d6wCVe37-B6gnG-9xr41Ul_h1oG3sIpIf1CRRtZ2x5q15gjdxWY9HqUndzkI_cYQGrpSFdva15FDwR00D24j_RWO1a-eFcGtGOs5b4eNvW1mtMbbwoJ1iAFJvkdmP2ZAZzxIT-4eg3PyJDi1XlWgqG01nLlhAULi8Lg3jCEMzOqDkyKnR98_F81R7Ceib5o1J09GOv7uDag50P2eMxiaNScNgd7tdv8B) | [Open the whole flow in Diagramforce](https://diagramforce.com/#diagram=v2.zVz9buS2EX8VZlFcr-16IWm_3eSAjX1ODnHuAtuXQxEYgrzieoVopYWotc89-AH6Hu0z9P8-Sp-kMyQlURKlpbzZoEAuF1MkZ-Y3nxzS-dJ76J3a_Z4Hf_XsgTMdWL1-7w38AEiy3WaLgpCbdULZOg59sghpkjLyGKRrkq4p_JFf-iShYEcBaJoAfIRuvCAky7UX3VMGW6J0qzB-hP-UaP-IKslE_Q6ZOuud_iJYc12WgmXKdf5qcAFLr-XQFud-7p1OrHm_99Q7HVsgCMPBx96pY1v93hoGJzD4d_jZsiwhULbcp2AhqCqgFeL4ck39XUjh04MX7ijXThA-kf_8m6ySeEMcyxmdWPMTy76xrFP-zwB2_Qv8sQBDscu3uyD0aXLztFU3ugzu12kEwiL_ckq-5MyLHjzGYShWLD7efHAvF3_78PHGPVu8_3lx3Xu-BZmF7_HtYdIujS-9XYScXwhQ0yS4v5f0C5l8-AJWsArud4mwSbBg-Y1wKTk3CPkZWGHi5pp2f0aGWFkDC8aC-4hHnkINw8mIq8G2rYmRIjglxaZySrSNjVf5SrS7fIL4TpZxGII_g4QD8tZbrkmQUiExgWk7oMJoCoOMxI9RYbVsADt7uVTvUrpBH67ufkU38QNdhCH58lXl23MOoADHRQ24EMGWAiVj9IZTMzMWuxAkQ15LOn-S4OlZQOSuQXrEzUP_JdJYSIqbpDG5o2QrpgOQ6PbU1wPD3f-mMDUiufnyVfVLoULJSB2oXAldYBpbTieYVCK0gTgCdE6XoZcoAY08CN0DPMt4s-XfYo7hEnLDH5lEigdIMyta-D4ZW38luvFpw_isaXysH583zJ83zLdlCKsa8McIfMVALxP7EPPlVHTGm5E3Mt0dTj6C4XImCrM9W9Plr-4qTtwzMIAKOGA-AcP4Wk9Po5FhWMT9CexPsv2pluqrbJSRYAW59km1RG6cjNDPAUshEn4OBHaYeXE2z7aIULxLwaopQvO9xwTFPnkf57SrWTKfpeSqM_CLXUpdpVQYCPoBsAADT4JgnvGU_bM9YmAveQwYWEOEnhb5Ae4DVvF8W0YeVyIpOWEv_nnIcIazDgpAMqREhrawoCij4B0g91ICCNJkA7UoeVwHy3U1svAqiVsxgLVj1OeqT9fwE2JYUZIMolDoFW7cJ9xCiwGN2nTrFPTl5zPpO8hKFKck2oVhrrQ6ke664072EuU59sTpoDxOp0l7GiZE5Jd6kv4kAw3qIaFQpgvFeDUvA7XSiJcUO4b40s9LSn3G_Q3KtYfAh6W50gfkE073xNJsrqcW0J6orTHTxBHUnxl54CpLO2QNbkgDxJ3cw7mHBBHEQKhNEuQgToqJfkxZ9McUFjxQHiR4SIBKNCPDS3iQFg6CXohL11CrYmAtm2nFDhd3QAzjithLHAf6EvdFCBz7T-KzLohoVysGdRFEvvsWGXIh4H3PGXLlkSMPKWkCzvPhirxjH6Tc3_Cx3GAbmOlktfUIfxnHW42BzqcjM_tUY7oSyXFbxjUodFcN5QNewWfF7RVd0QTP7W3RVwP8Wb6DSfjOkTwPktqqiyBhWEnTDabf0JM_KOA1FXYNCNqzuVl8rtVytSKuAqbwMtULW-AUtidXlOtDIzQb1x8GZgtbCrQFRxdBCOFMB_NkaGapSJFkFOsFdAtDr7LVBd4iFeqrZpkHeUiT-zWrp1K8inNtFshPe8tdkshyz23ikPz3H_-Egg-9TzH5Z1MFNxz9cP4PlG55OlCmH8JRof7rGFJWscA9pwwSto_NqgYDwBU69U8nZmUorle0TkoU6T6WXmU71M5Rfj5tANtT1UZCcFsCNTuUIIrB8HzE0hO-XrEp4m231EsYWaHzHM-hv3zVtEOheC7q3ZOyqhAzn3QZbIJUmWLX3Fub8Tp7uGMNrQ4enuV9QbRIxnQvW7mf12qKdQxpVbg15mtOAgsUpbrwIhEOhHvUquJAfEaTaEl9PDMqoSRnbU9Q0Eo08KqHw28058Jnsnh_Tl6yJY8W4Or_UrtHrEPcaRC3a_z5vxK-cIFPXpC631IosrEUqZUkZTfAyZoztj0zOyXI5dSILJr5Tx4czVhxhsajANbdcF6ABbI5tJGn7NymEy9inuxGXoEXQOb3yR2nBXkwDNFlcIGkS9Reu1gHs5dIGsoBsvF-pYyfHMIQSnF0i0dgnt-qMCkJblF0eYlD4hWRwlaNbM_0zH68FUQZYpMfuaSsSWH8jCIU36opZ-iIIOXMRwepqkzwd9ARJ1hSkThg_CaKsrspyu6kqL3etMhiTdWfhrbhqaZuwNkZp9GlrmiaBPQBSwIv9UBT5Dy4D1LIFJ8AN5pq2lnYKhEphnf3ONfvvQ0Pc4JOmYyYIe9CtDOqWH_YpTBJQZWlMRpELNIRDSl2E8nrJMtCwBDD0k1zhvo65pu9eS6dKBW7dUEe932cBqunPfrIvWbkGDYRhbVKCwXYcjK0lYlX-VdWtEBwPYNiBm06wpnBUpihbITnXY4QygC0TPCDRKMivu9ZJX3V1NQ0q6oqNIlzugoinufPwZLCeEsTTkyTNZtnF_nzbsew_8PeRg-VC7xsm8qMYinv_eAdXqhZVXwsFlTzbWlZLe9ql_Gcqj-ZKEUBau69ojVlQaldkt_bvis1ZtG2eTXifgStuu_Ola1f7C16-9N7jOuCAK5d9pC3ka-4x9wSle94qnYQ7EbvwNXl7Z227UfycsMpdyjM9l_4vugXSyXvu0mxX3iTwvvVksYrQZf6p3jdKVJi6cKk1mI2uCn5huy5IiGvwXd9vMnBQn_vRaAGoS43gTlOHW8CBU7VdoVEC8sF3fVYAuXEttQUNUBQt9HXQZRSQORNn9Oq7VsGRW1Xiybw3oZ5ninG41n3hnlORMEE0jCc7eQV6HXowWzeluZtb34hJwqgrE2dpY2BrvFbIZPFDRFImHhn0ZC7yBs4S8ql4tTKyA0PYLcqaNfozm_x1Unl1QiMZ8O5DQ0tAdZkbvh2hOKJWe5SSm78nYt4Y1TNaOVPVUiusrCrBl1s1Hu-D0bB-oTtlmuMmx652_n3UBjFjxHYDDbuIV7C8DXgzcAgl5RnXgWQ72gq7ecnvNtgaCyAUKVEh1nARSxaxtVuQjmmNkMDm0iVFaSIIBWLN1b8mkl-ER9WvIWBvoIoQoRR0n7RZqgjlu6SSIWLl_y8hbrx0uUaS_aEC8QttYJHGQm3CC6sAypT2zJGpYwHKRPUY1OKeAVKpTnvfH5Eb1Lx4J2v3FnLFC72pRTTeFnaGzwHgQ1tNMLORoZ3b4IKyagQQaWqvx-9bam-aFfKL3_AdzwYU28H2cZctFyp8lpKLRF-CkL0UOBuOEbutvAzf4BXvsDOE7wjgua4dEU_H3E5ecXt4di3-K8V7PHgJa9PTu7uT5b86Ra-XLjKhyOo807uwG5ogh8-QZiBDUJce1Ohf4EhqN_7MwxPLHxwV2yeArcnjGIfy0ueoB56rorrGImLbxzJcGJxmmroG09kmVG6Fbed8TGErnJxkOBDI8Ebbrxz255ZWvmns2PI38DMQTCMjGCo39rnZ_zRXIvAyDoGAnU-DhJ-bCR80z1zXiyNZGHvlF4X2LPJMSBo4uYgICZmQFTqrjwKTGW1OBn_DlGgysVBgk_Nwh9debswJR_EKjUATC2t6Mcx_zofBwk_66D12gOIDIGxbWut_zghsIGZg2CYG8GgvDbLGwb2WJPwZ9NjCK6Qf5Gwq7u8smHyNxIGl0H0q5SWV1_5w_7iwfwW739P-V_AXJrGm9Kj__3XHuoGabztqQw5xgx1o6NhtDtzQ2PmXsZQ7SVmGzMjc2Za99Uw0nK4q3HU7_3M6-_PeHSRB7uRhXxi-TuZ5yO3Cu9jY94NWWkQovVE1gbupBODxmS0Vqg9QLUxN-1ghns317FkYH0zcx7MbK7x1zI0FnfJLc6TcVAEw4s44b-XgfHtts9_E-iHIPLhC9709xTW5-asm_DU6Mj1t7xtgNpWR39u317DVbVf3ObKmeNCCe9IX3ZsZUh1Zts8ibSx0Mqx2lVtRdE5Oora34Bp5ck8bezfvIUjY4xGvydG2S9adLS2aaO1jV9gbU3QaHhvedTVJkLuHeP5pJL8-FBJhElngziSACpT0xdZqU69vx2q0y6omqckQ240crQ-TWyF1zzrGNPQ8Gesbsc83XQ3vqZnfb95Knfsjjo34awxoWt-vaMV4q65aM_--85a5XdLJvHWccaZWw2Hs2JIdStn-LITWTM3Onwbn420AtwhkRkRaCpBtLelrZx1TFJ7CTRwVrqSbNN4rt7JOK_nhuNiqKTxSSfmG3noEp5CukrL-TTjbjobSYbnVsOIPXcqNjs9PvzmomiwH42sxqEXCTw7eqgxl1cTXSaW1Tj0Innnh2evBP_PCXvPvTXpppbCU7805MycTJvjphHbshxMarq8t-DvLC89lmIwES1FP0AR8U26DdDtSYdD66BTeR2R4glTW3CZZb8BgrL1S0PObFLtBfGhFyEwdKy9CNjH64oVz8W6NcHmY7UJdvv8_D8)

> **Note: You Should Know**
>
> You can post the alert to a Slack channel instead, with the **Send Slack Message** action in place of Send Email. It needs your [Slack workspace connected to Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enable_slack_notifications.htm\&type=5), and a 1-minute **Wait for Amount of Time** before the action (Send Slack Message makes a callout, and the flow has to commit the alert first). A Slack channel reaches everyone in it, regardless of whether they have a Salesforce user.

To see your customised flow fire before any card crosses a threshold, give one card a credits branch, as in [Credit Thresholds for Specific Cards](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#credit-thresholds-for-specific-cards), with a threshold of `0`, and run the flow as in step 3 of [Burn Plan Alert Testing](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#burn-plan-alert-testing). It raises a real alert and notifies your recipients - warn them first. Afterwards, delete the test alert by ID and remove the `0`.

With the changes above, the alerts arrive earlier, cover the cards you choose and reach the people who can act on them. That is a big step up from the default, but an alert still can't tell you whether it needs action. Let's solve that.

---

## Data 360 Credit Burn Plan Alerts

**A bit more work, but you get alerted only when your consumption puts your contract limit at risk.**

Half of your credits gone by month 10 of a 12-month contract is good news. Half gone by month 2 means that, at the same pace, the pool runs out in month 4, and every credit for the remainder of the contract bills at the overage rate. Standard percentage thresholds can't tell those two apart - they measure where you are against the whole pool, never how fast you got there. A burn plan can.

A burn plan is the line you would draw on a burn chart - the cumulative consumption you plan for the end of each contract month. It answers the question finance asks: will the credits last until the end of the contract?

The alert fires when consumption goes above the plan for the current month, and stays silent while you are on or below it. Every alert then means something.

To build that alert, you have to give a flow the plan yourself. For every card, Compute Consumption returns the developer name, environment, buying model, consumed units, total entitlement and the alerts already triggered ([ConsumptionCard class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdw_ConsumptionCard.htm)), and that's it.

The contract dates live on the Consumption Cards tab and in the alert email, where no flow can read them. So the plan goes into custom metadata, month by month, and a small scheduled flow around the same two Digital Wallet actions reads it.

> **Note: You Should Know**
>
> You've just learned how to customise the Consumption Threshold Alerts template, and now I'm showing you a burn plan flow. Which one should you use? It's best to run both.
>
> Your customised Consumption Threshold Alerts flow covers every card, with or without a plan, and only it keeps sending the daily overage email once a pre-purchased card passes 100%. The burn plan adds what that flow can't see (whether you are ahead of schedule), but only for the cards you plan.
>
> Run that flow alone until you have a plan you trust (for example while the credit sizing isn't split into months yet), and add the burn plan once you do. Running the burn plan alone leaves every card without plan records unwatched.
>
> Run them for different audiences:
>
> - The threshold alerts go to the people who can find what burns the credits and fix it.
> - The burn plan email goes to those accountable for the spend, who need to know whether the credits will last.
>
> Cards without a plan then reach the budget owner only through the platform team. Agree how they escalate.

### Data 360 Burn Plan

Start with the plan - it matters more than the flow. Take the contract start and end dates and the total credits from the card on the Consumption Cards tab. If the card shows `Multiple` instead of a date, [several contracts feed it](https://help.salesforce.com/s/articleView?id=xcloud.wallet_multiple_contracts.htm\&type=5). Go through the contract list behind it before you plan anything.

The simplest burn plan is linear (1/12 of the credits per month on a 12-month contract), but I don't recommend it for the first year of an implementation.

The historical backfill, the first full identity resolution and the ruleset iterations all land in the first months. A healthy implementation runs above a linear plan from day one, the team learns to ignore the alert, and nobody reacts when real overspending begins.

A phased plan front-loads the build months.

| Contract Month | Month End         | Linear Plan | Phased Plan | Phased Plan in Credits |
| -------------- | ----------------- | ----------- | ----------- | ---------------------- |
| 1              | 30 November 2026  | 8.33%       | 15%         | 1,800,000              |
| 2              | 31 December 2026  | 16.67%      | 25%         | 3,000,000              |
| 3              | 31 January 2027   | 25%         | 33%         | 3,960,000              |
| 4              | 28 February 2027  | 33.33%      | 40%         | 4,800,000              |
| 5              | 31 March 2027     | 41.67%      | 47.5%       | 5,700,000              |
| 6              | 30 April 2027     | 50%         | 55%         | 6,600,000              |
| 7              | 31 May 2027       | 58.33%      | 62.5%       | 7,500,000              |
| 8              | 30 June 2027      | 66.67%      | 70%         | 8,400,000              |
| 9              | 31 July 2027      | 75%         | 77.5%       | 9,300,000              |
| 10             | 31 August 2027    | 83.33%      | 85%         | 10,200,000             |
| 11             | 30 September 2027 | 91.67%      | 92.5%       | 11,100,000             |
| 12             | 31 October 2027   | 100%        | 100%        | 12,000,000             |

*Example: 12,000,000 credits on a contract starting 1 November 2026, with 25% planned for the two build months, 15% for the two ramp months and 7.5% for every month after that.*

The split above is an illustration. Your numbers should come from the credit sizing done before the contract was signed, spread across your implementation plan, and updated once the initial backfill shows what your data really costs.

### Burn Plan Custom Metadata

The flow reads the plan from a Custom Metadata Type. That keeps the plan out of the flow itself.

A new contract or a revised plan means editing records, not the flow, and the records deploy between orgs like any other metadata. Custom metadata comes with your Salesforce edition (it costs nothing extra).

In **Setup > Custom Metadata Types**, create `Credit Burn Plan` (`Credit_Burn_Plan__mdt`) with these fields. `Label` comes with every custom metadata type, and you add the other four.

| Field                | Type                                | Purpose                                                                                                                                          |
| -------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Label`              | Text (standard)                     | Name of the record, for example `Data Services 2026-11`. The record's API name fills in from it.                                                 |
| `Card__c`            | Text (255)                          | Card definition developer name, for example `PlatformServicesCard`.                                                                              |
| `Month_End__c`       | Date                                | Last day of the month this record covers, for example 30 November 2026 for contract month 1.                                                     |
| `Planned_Percent__c` | Number, length 3, 2 decimal places  | Cumulative share of the entitlement you plan to consume by the end of that month. If you deploy it as metadata, that is precision 5 and scale 2. |
| `Planned_Credits__c` | Number, length 18, 0 decimal places | Optional. The same plan in credits. When filled, the flow uses it instead of the percentage.                                                     |

> **Note: You Should Know**
>
> `Planned_Percent__c` is the default, even though credits are easier to read. A percentage follows the card's entitlement. When you buy more credits mid-contract, the plan grows with the pool and no record needs editing. It also works the same for every card, whatever the size or unit of its pool.
>
> The exception is an overage - once you consume past 100%, the overage invoice can add the billed credits to the card's entitlement, and a percentage plan grows with it. On the 12M-credit plan above, 1M credits of overage raise the entitlement to 13M. It becomes the new 100%, and the overage no longer looks like overage.
>
> Similar confusion can come from a card that shows a wrong total while you wait for Salesforce to correct it.
>
> You don't need to change the flow for that. The one described below uses `Planned_Credits__c` whenever a record has it. Fill it in on the records for the remaining months, and they keep the credits you set, whatever the entitlement does. Once a correction lands, you can clear them again.

Once you configure `Credit Burn Plan`, click **Manage Credit Burn Plans** and add one record per contract month. For the example phased plan above, the records for the Data Services Credits card start and end like this.

| `Label`                 | `Card__c`              | `Month_End__c`   | `Planned_Percent__c` | `Planned_Credits__c` |
| ----------------------- | ---------------------- | ---------------- | -------------------- | -------------------- |
| `Data Services 2026-11` | `PlatformServicesCard` | 30 November 2026 | `15`                 |                      |
| `Data Services 2026-12` | `PlatformServicesCard` | 31 December 2026 | `25`                 |                      |
| …                       | …                      | …                | …                    | …                    |
| `Data Services 2027-10` | `PlatformServicesCard` | 31 October 2027  | `100`                |                      |

A plan for another card, for example Flex Credits (`FlexCredits`), needs no new Custom Metadata Type. Add its months as more `Credit Burn Plan` records, with that card's developer name in `Card__c`. The flow picks each card's records by that name.

On Flex Credits, plan for Agentforce and other Flex usage too (they burn the same card).

### Burn Plan Alert Flow

The flow runs once a day and, for every card, finds the furthest contract month whose planned value your consumption has already passed. If there is one, and no alert at that value yet, it raises one and sends an email. A continued spike that crosses a later month's plan triggers a fresh alert to make sure you can react fast.

![The burn plan alert flow in Flow Builder's layout: a daily schedule, a Wait, Compute Consumption and a loop over the cards. For each card it sets the consumption, gets the plan months from the current one on, filters and sorts them to the furthest month already passed, and in a loop over that month checks for an existing alert, waits, creates a consumption alert and, if it was created, sends an email.](https://mateuszdabrowski.pl/img/article/article-image-d360-burn-chart-alert-flow-light.webp)

Diagram: the burn plan alert flow, built in the steps below. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.tVn9bts2EH8V1tgfSeF4ku34I-uKOU1cDHXTIklbDEMgKBbtCJUlT6KSeoEfYA-yF9uT7I4SJUqiZdpJ_mlj8j5_d7w7Uo-N-8aJ2WzY8F_DbLX7LaPRbLxNLLRJp2eQdyF1XEZO49Annz3bJyOPhgyo0OCZFzzAnymAHxFlYf171POucfJnos2yImZnfM6sNQbWq3RpibQ_GiedXrfZWDVOjg2wLcLFh8ZJ2zSajTtY7MHi3_DbMIzERsHuUAg6og-6PFyf3lEn9ihs3dteTLk7rrdqEpsRdkcJN4UwOJtkFcRk6U6_N4kfkCDJivUNmJRk-_VqieyjmAUTO_ZR8DjxmYXufE7DlECodGAHcJ-58zhMsgByJt0j3AiAPUHkijIL8jWKF0tOWEBmFEXu3OeHXAFPf6CHD2WkqIEq9dqZst8ZXWAWJ_vUIYkd5PHVOzgRUSv2XRaJzfUv5NxnLvMospZJWcBsT9pfZ47zBLIgr-AQOEW3z-jUjRKjhNPtTps7bfZ7PS2vuXiSi6cKlUHMpsGCcleTxSaBOiNxlXMq3xEplazIUFpcTcuNUmLyK2Eh0KLjKKOoQcgJICPDBzei5ABSEJIHjhsIiw4hDwVkwGn9AXHjCjRAE5lidvp6RwlNAwUkV0CVaiXgLoKEGvma8Cc45qwkAWUEZXrJ_fcg__yHGzEoIIki4kbEjz0vw60qexfseDoWEZsEwVKBVrerl2FCIpX-ngaeB7UDlF_SGQ2xufJztFjGxSRpTVOOSoZlEuQk2yhAgHPmhhWusRtGACMcZsIC4tnpDwmUS2pjVbKwomthY5qGHjipZJJKplVlaqjGru9YMqU2RgrOp4FTTckiRLB_SadBEsYKUO2OXnUGKURoyZoq3aQ-bU04UPgwrUn5IChmrsdgchLV7moaLClUIFGPMWvO6Mz1-Qk5o_fUA4Lwwl7QNRldnJHrpKF9RZg4H0LpUycZAKKEiIvGoRZa6GJJ3gLZR5i57kbzYK2I1yVlMDdEEvrYfmc8AgubTe_Q95BjSQI_bY68hcO0WjzpPu_cNG02B6FIHYfYEVhRBa31ZuZSz3m7PiyFdhyDUTTLMd3A9k1DO66JCiJUULXmLKYJxBbOWHzTshZOMaQYQ8ua7hJPHhfr3Od8__3zL3D-hE623sUhIMdwBlXFbC_oZc-UwCuPtwR9frLH3GlFAAbdtlYAUBWRy5AIgdIGdTVSREurFlXRWGc5LW4SOfXpZHTx4eto8uX84PHVNAkLjmBW1dJWehqt9DhCUNdNMp58-nSpzws3qymQIS_5mZiGQV5D_OQh7fCQvMEUEyOeFMGrAEYorQgipSJ-w35Xb2wFdmX8lBY8dzd5fFXlzWPIbbtdSfSFY-bQCAB28DIpOCbuwpXnHVOC9JuNp57O4MBZik5fxBeJVf1moHcqUnaqpfYBKPi1HWuPST66PtCoIJT3hIf2DM4vyXc2-JuMz4r2WnI0uwAcG0_ztKjwhVzcGsaRSLhyIDum3vFINShudmrdNleIfQFIpgmJiiK9ySopyph8ihkQSYBEvGmQba1CNc6-CbiwYrvYdLnagmWWK72OJphcj4xlYRSrMaMIK6dTDGVFaDdRleG1-ZQlPTDkQF_fhTS6CzznC17Fsyojc_AJrlDRSpNcxnUbR65Po-jcvy-pEVNGiSJnrRk_FGLqhpVMZBzZc4pvSJ5CQr6ZM-ydhZtu7nIqpjoiKOdwDXZn7tQudQr-0AW__4pduNGe4FVf6pbAZ50vIKylJy9YF8sia82OkZbyoe7DDkw4QgqtaKOLpYcPjNIr3lRKcPs2uKdkmVzGyqlHUcjIcSDLokLJu42dOWVHwYNPw9_oDxufVVtQLDKkOOdVnMy08stbvQkF9tPAWRWCjyMxZu-52H169HOs1KXHspDALIYN-rsUsK6ZlOx28VJsbgwYsgv56ROKrOGz62HggKVzjCxL-M0fjiuvJlmh6w-TlOkWHnhMs88taKMFNi6e4j8zEHRvhwdHR7fzo6nt39vRIQi7zJZ9OFhHt3DxoSFufANJIMBD3uuqEWNM2WbjNez0DHwwzuUzsPooovgSY4crgHVddrut5Xb-TJYdkmEvPSSFd0DE4fkdztU_ydeOZojlZ8FsLBgcq_wVOfbsEZZteJLTXS2nq296wvFjUQ1Lqd19Ecerduzl_Ow2O89R-v2oNXH976n3vBBkn2HybyFLvCmd8P_ARsZ4Oc0_0Wwf1GUBLFg2ZIPa2gbtpkdh6O7GdbSN28-g9JG1zoSuvgkKaQql1S8rFfXNxoS3WjvNvyQJx0FIzuG-iQl10-Rf1T7AJRR2vIBzZTYfa9tcb4zCesWTRx16PW1LtghWmKK8vdcZ09c2ZqtoVVxV7w515gz0o7RNtMKc0nN6nSFDbUNqhG7IlcoT9bMnu2nslGO1BimcqH7dqoPS1K_v9YK31fniM4UC1K8cVBxDe2II7HXRUpwaOoN86UY2f89usNkaVdXdfF2uhXaHZqCnQWFb-RNwrUH6raFOrLJFSBe1uthmgRz0jDS27c5xvlSI7S5dYYP-3eqMR2esYG5m23DYTs0dGptWzE4pN3svBfcuLigQ73aNjUt7Odp_uRqyi6uKwtEzjI1Le7k6eI7WE7rzO7Z1sKv41zckq5qFpbbREaE83rTS7XexM6ma14g__E7siGHBSO4sjos-4mcHE27-23ra8ElTZxWQ_Lmirpz0u7lrzcJK2-gNRG6nacGX9gNguAGAm_X6fw)

The flow opens with a schedule, a Wait and the loop over the cards:

1. In Setup, go to **Flows**, click **New Flow** and create a **Schedule-Triggered Flow** that runs **Daily**, with no object. Daily is the most often a scheduled flow can run, and it is enough (Digital Wallet refreshes usage every few hours). Pick any start date and time.
2. Add a **Wait for Amount of Time** element of 1 minute, then the **Compute Consumption** action. A scheduled flow with no object can make callouts only after a Wait, and Compute Consumption is one. The action takes no inputs, and its `Cards` output holds every consumption card in the org.
3. Add a **Loop** over `Cards` and call it `Cards`, so it matches the references in the steps below.

Next, find the furthest month you have passed. Why the furthest and not the current one? Because a spike can pass next month's plan before this month is over, and only the furthest month tells you how far ahead you are:

4. Inside the loop, add an **Assignment** called `Set Consumption` that copies `unitsConsumed` and `totalEntitlement` from the current card into two Number variables with 2 decimal places, `Consumed` and `Entitlement`.
5. Add **Get Records** on **Credit Burn Plan** called `Get Future Plans`. Filter it on `Card` Equals `Current Item from Loop Cards > cardDefinitionDeveloperName` and `Month End` Greater Than or Equal `Running Flow Interview > CurrentDate`, and store all records. That gives you the current contract month and every month after it. Once the last month end has passed, the card has no plan and the flow skips it, so add the next contract's records before the renewal.

> **Note: You Should Know**
>
> The flow takes today's date from the user who runs it, the [Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm\&type=5). So the plan moves to the next contract month at midnight in that user's time zone. Set it to the one your contract months follow. The start time you pick in step 1 is in the [org's default time zone](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm\&type=5).

6. Add a **Collection Filter** called `Find Reached Plans` on `Credit Burn Plans from Get Future Plans`. Set **Condition Requirements** to **Formula Evaluates to True** and enter the formula below, which keeps the months whose planned credits your consumption has already passed. Picking **Current Item from Find Reached Plans** in the resource picker inserts `currentItem_Find_Reached_Plans`.

```text title="Find Reached Plans formula"
BLANKVALUE({!currentItem_Find_Reached_Plans.Planned_Credits__c}, FLOOR({!currentItem_Find_Reached_Plans.Planned_Percent__c} / 100 * {!Entitlement})) < {!Consumed}
```

7. Add a **Collection Sort** called `Sort Reached Plans` on `Credit Burn Plans from Find Reached Plans`. Sort by `Month_End__c`, descending, and under **How Many Items to Keep After Sorting**, choose **Set the maximum number of items** and enter `1`. What is left is the furthest month you have passed, or nothing while you are on or below plan.
8. Add a **Loop** called `Reached Plan` (API name `Reached_Plan`) over `Credit Burn Plans from Find Reached Plans`. It runs once when you are ahead of plan and not at all otherwise, and its After Last goes back to the `Cards` loop. A loop over a single record looks odd, but it is how Flow Builder hands you one item from a collection. Create the two formula resources the next steps read, `PlannedCredits` (Number, 0 decimal places) and `ConsumedPercent` (Number, 2 decimal places):

```text title="PlannedCredits formula"
BLANKVALUE({!Reached_Plan.Planned_Credits__c}, FLOOR({!Reached_Plan.Planned_Percent__c} / 100 * {!Entitlement}))
```

```text title="ConsumedPercent formula"
ROUND({!Consumed} / {!Entitlement} * 100, 2)
```

The rest goes inside that loop, and only a card ahead of plan gets this far:

9. Check whether you already alerted at this planned value. Create a Date/Time formula resource `MonthAgo` with `{!$Flow.CurrentDateTime} - 31`. Then add **Get Records** on **Utilization Alert** (`TenantConsumptionAlert`) called `Get Existing Alert`. Filter it on `Alert Scope` Equals `Current Item from Loop Cards > cardDefinitionDeveloperName`, `Trigger Type` Equals `ThresholdUnits`, `Trigger Value` Equals `PlannedCredits` and `Alert Timestamp` Greater Than `MonthAgo`, and store only the first record. Flow Builder warns that a first-record lookup should filter on a unique field. Any match will do here, so ignore it. Follow it with a **Decision** `Not Yet Alerted` with an outcome `No Alert Yet` where `Utilization Alert from Get Existing Alert` Is Null `True`. The default outcome goes back to the loop.

> **Note: You Should Know**
>
> Why the check? Once consumption passes a planned value, it never drops back below it. Without the check, the flow would raise the same alert and send the same email every day.
>
> The object reference says an `Active` alert [suppresses duplicates](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm), but in my tests Create Consumption Alert created a second alert at the same value anyway, and marked the first one `Cleared`. Both the Consumption Threshold Alerts flow and this one run their own check instead.
>
> The check looks only at `ThresholdUnits` alerts for this exact planned value from the last 31 days, and the percentage alerts from the other flow never block it. You get an email each time consumption passes a later month's plan, plus a reminder a month later if nothing changes.

10. Under `Not Yet Alerted`, add another 1-minute **Wait for Amount of Time** (**Create Consumption Alert** makes a callout too). Then add that action with these inputs:

| Input                          | Value                                                        |
| ------------------------------ | ------------------------------------------------------------ |
| Alert Trigger Type             | `ThresholdUnits`                                             |
| Alert Trigger Value            | `{!PlannedCredits}`                                          |
| Business Environment Type      | `Current Item from Loop Cards > businessEnvType`             |
| Card Definition Developer Name | `Current Item from Loop Cards > cardDefinitionDeveloperName` |
| Usage Model                    | `Current Item from Loop Cards > usageModel`                  |
| Send Notification              | `False`                                                      |

> **Note: You Should Know**
>
> Two inputs in the table are deliberate:
>
> - **Alert Trigger Type** is `ThresholdUnits`, and the value is always in credits, as `PlannedCredits` converts a percentage plan first. That way, a burn plan alert never looks like one of the percentage alerts from the [Consumption Threshold Alerts flow](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#digital-wallet-consumption-threshold-alerts). With percentages, a month planned at exactly 50% would leave the same record as its default 50% alert.
> - **Send Notification** is `False`, because your own email in step 11 does the notifying. It puts consumption and plan side by side and goes to whoever you set as its recipients. The standard Salesforce notification and email would only repeat how much you consumed.
>
> **Create Consumption Alert** stays in the flow even with its notification off - every alert lands in `TenantConsumptionAlert`. That record is what step 9 looks for, and it gives you an audit trail of the months you ran ahead of plan.

11. Add a **Decision** `Alert Created` with an outcome `Created` where `Outputs from Create Consumption Alert > Is Created` Equals `True`. Under it, add a **Send Email** action to the budget owner, product owners and managers responsible for the spend, or a team mailbox, with a subject like `Data 360 consumption above plan`. The email leads with how far ahead of plan you are, so create three more formula resources first: `PlannedPercent` and `PointsAbovePlan` (both Number, 2 decimal places), and `DaysAhead` (Number, 0 decimal places). The first two work from the credits, so they also work for records that use `Planned_Credits__c`:

```text title="PlannedPercent formula"
ROUND({!PlannedCredits} / {!Entitlement} * 100, 2)
```

```text title="PointsAbovePlan formula"
{!ConsumedPercent} - {!PlannedPercent}
```

```text title="DaysAhead formula"
{!Reached_Plan.Month_End__c} - {!$Flow.CurrentDate}
```

Then click **New Resource**, create a **Text Template** called `BurnPlanEmailBody`, switch it to **View as Plain Text**, paste the text below and select it as the body:

```text title="BurnPlanEmailBody text template"
Data 360 credit consumption is above the burn plan.

Card: {!Cards.cardDefinitionDeveloperName}
Consumed: {!ConsumedPercent}% of the contract's credits, {!PointsAbovePlan} percentage points above the {!PlannedPercent}% planned by {!Reached_Plan.Month_End__c}
That is at least {!DaysAhead} days ahead of plan.
In credits: {!Consumed} consumed, {!PlannedCredits} planned, {!Entitlement} in total

What to do next:
1. Open Digital Wallet, go to the Consumption Insights page of this card and look for the usage types that grew. View Consumption Insights by Tags on the home page shows the resources behind them.
2. Check whether that growth was planned, for example a backfill or a new data stream.
3. If it wasn't, pause or reschedule the resource behind it. If it was, update the remaining burn plan records with finance.

You get another email when consumption passes the plan for a later month, or a month after this one if it stays where it is.
```

Each card above plan gets its own alert and email, and two cards over plan in the same run send two emails.

To use another channel, swap the Send Email action for one from [Alert Notification Channels](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#alert-notification-channels), and for Slack, see the note in [Custom Email Alerts](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-email-alerts).

Flow Builder warns on Send Email when the Automated Process User has no email address. As in [Custom Email Alerts](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-email-alerts), enter one before you activate.

It also warns that Get Future Plans, Get Existing Alert and Send Email run inside a loop.

Leave them there - the loop runs once per card, and an org has only a handful of cards.

12. **Save**. Activate it once the [test below](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#burn-plan-alert-testing) passes.

### Burn Plan Alert Testing

Neither a sandbox nor a demo org can run the Digital Wallet actions, and the first real run happens in production. Make it a controlled one, with two test records dated so far ahead that no real month comes after them. Three debug runs then show the alert, the escalation and the repeat check:

1. Put your own email address in the Send Email action from step 11 and **Save**. The test emails then come to you, not your recipients.
2. Add a `Credit Burn Plan` record for your card with 30 December 2099 as `Month_End__c` and `1` as `Planned_Percent__c`. No real month end comes later, so the flow picks this record, as long as your consumption is above 1%. Early in a contract it may not be yet, so use a smaller value (for example `0.05`, as the field takes two decimal places).
3. Run the flow with **Debug** in Flow Builder, or with **Test** and **Run Scenario** where [Flow Test Mode (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_test_mode.htm\&type=5) is on. Make sure **Run automation in rollback mode** is off, so the actions run for real, as Test Mode can tick it by default. Keep **Debug wait element behavior** on, which is the default. The run pauses at each Wait, so [keep its Wait Path and click **Continue the Debug Run**](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm\&type=5). The alert gets created and the email goes out. Its days-ahead figure counts to the 2099 test date, so expect a number in the tens of thousands.
4. Check the email, then query the alert record in the Developer Console. Expect `sf__ConsumptionThreshold` as the `AlertType` and your card's developer name as the `AlertScope`.
5. Add a second record with 31 December 2099 and `2`, or any value between the first one and your consumption, and run the debug again. The flow now picks the later record, a new planned value, so a second alert and email follow. That is the escalation.
6. Run the debug a third time. `Get Existing Alert` finds the alert from step 5, so the flow creates no new alert record and sends no new email.
7. Delete both test records, put your recipients back in Send Email, then **Save** and **Activate**.

Deleting the test records doesn't remove the two test alerts. You can delete them by ID through the API, for example with `sf data delete record -s TenantConsumptionAlert -i <Id>`.

Delete only those two. Compute Consumption drops a deleted alert at once, and a real alert you delete fires again on the next run.

If you keep them, the query below lists them too, and you can tell them by the date of your test and their trigger values (the two test records' planned values in credits).

```sql title="Burn plan alerts recorded by the flow"
SELECT
      AlertType
    , AlertScope
    , TriggerType
    , TriggerValue
    , AlertStatus
    , AlertTimestamp
FROM TenantConsumptionAlert
WHERE TriggerType = 'ThresholdUnits'
ORDER BY AlertTimestamp DESC
```

### Burn Plan Alert Limits

The burn plan alert is a great tool, but it has three limits:

- **It only reports.** Data 360 keeps consuming credits until someone pauses or reschedules the resource behind the growth, so agree up front who does that when the email arrives.
- **It reports late.** The flow checks once a day. A spike that jumps past a later month's plan gets an alert on the next run, but a smaller one can stay under the current month's planned value for days, as that value is the target for the end of the month.
- **It doesn't know what grew.** Compute Consumption returns one total per card, so the email can say how far ahead you are, not why.

The delay matters most for the changes that multiply your daily burn. An identity resolution ruleset change can reprocess every profile, and a Marketing Cloud Next send that looks each recipient up without a key scans a whole table every time.

The [lower thresholds](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#lower-percentage-thresholds) shorten it. Most of them sit 10% apart or closer, and on a 12-month contract, a spike to five times your usual daily burn reaches the next threshold within about a week.

Catching it on the first day needs a stored history of daily consumption and a baseline to compare with. I don't find that worth building for most orgs.

When the alert fires, finding what grew is up to you. The email's next steps send you to the Consumption Insights page of the card (it breaks consumption down by day and usage type). For the resources, open View Consumption Insights by Tags, where standard consumption tags tell you which data stream, segment or insight burned the credits.

> **Note: You Should Know**
>
> You can use [custom consumption tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_intro.htm\&type=5) to add your own categories (like department or cost centre) at no cost. They apply to consumption from the moment you assign them. Set them up on day one of the implementation. Tagging after a spike won't explain it.

---

## Sum Up

1. Set up alerts that warn you before Data 360 runs past your credit pool and bills the overage [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#data-360-credit-consumption)
2. Start your Data 360 implementation by activating the Consumption Threshold Alerts flow in production, after checking the Default Workflow User [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#digital-wallet-consumption-threshold-alerts)
3. Add `10`, `20`, `30` and `40` thresholds (the default first alert at 50% comes too late), and never remove `100` [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#lower-percentage-thresholds)
4. Add the full entitlement as the last threshold on any card-specific branch - it skips the default 100% alert [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#credit-thresholds-for-specific-cards)
5. Control who gets the alerts with permission sets, public groups and Send Email [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#custom-alert-recipients)
6. Compare consumption with a month-by-month burn plan, front-loaded for the implementation - standard percentage thresholds can't tell a healthy pace from a dangerous one [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#data-360-credit-burn-plan-alerts)
7. Run the burn plan flow next to the Consumption Threshold Alerts flow (the burn plan watches only the cards you plan), and send its email to those accountable for the spend [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#burn-plan-alert-flow)
8. Set up custom consumption tags on day one to explain a spike when it comes [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/#burn-plan-alert-limits)
