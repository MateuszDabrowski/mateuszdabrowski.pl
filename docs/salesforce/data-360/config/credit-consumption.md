# Data 360 Credit Consumption

> Every row has a price. See what each Data 360 feature bills, from ingestion to a single query, and how to make it bill less.

Source: https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-31  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Data 360 Credit Consumption

**Moving a million customer records from ingestion to activation in Data 360 (formerly Data Cloud) can cost you anything from less than USD 1 to almost USD 3,000. Every choice at every step of the data journey through the platform impacts your final bill.**

At the cheap end, you load those records in batch (free), publish one segment on them (50 credits) and activate it (60 credits). That's 110 [Flex Credits](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#how-flex-credits-bill), or USD 0.55 at the list price of USD 0.005 each. It can also take up to two days, depending on your luck with the load and activation schedules. You wait up to a day for a daily batch load, then up to another for a standard segment, published and activated [every 12 or 24 hours](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm\&type=5).

Now pick the fast option at every step to experience the hourly Salesforce real time, and the credit layers stack on top of each other. At Base rates (before any volume discount), that's 589,000 credits, or USD 2,945 - for the same million records.

![One million records on two paths through Data 360, step by step. Cheap path, everything in batch: batch ingestion (free, up to a day for a daily load), no unification (0 credits), no transform or insight (0 credits), segment publish (50 credits, up to a day) and batch activation (60 credits, right after the publish). Total: 110 credits (USD 0.55), up to two days. Fast path, the fast option at every step: real-time ingestion (250,000 credits, about 300 milliseconds), unification (75,000 credits, about once an hour), streaming transform and insight (7,000 credits, 2-3 minutes after the event), sub-second lookups (250,000 credits, one read per profile) and a data action with a data graph (7,000 credits, when its object changes). Total: 589,000 credits (USD 2,945), about an hour.](https://mateuszdabrowski.pl/img/article/article-image-d360-credit-paths-light.webp)

Diagram: one million records on the cheap path and on the fast path. Credits at Base rates, USD at the list price. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7Vldb6M4FP0rXncf2hkSAQHy8TDStJ3sy8yuNJ1qVlqNKoeYgkoBGZM2s-rv2vf9ZXuv-ShJSVOaKEmlzUNiMObec--xr33yN53RkaFRBj_U6Pb0bo9q9EPuISM9Rx8RiC-5DcIQIBHB3VhMU43Iu5gkTPopPI6eM-H6gYSQZoLDrSKiXzDsJZzf0PAZHf2Vm3d9zpJidJlGjSb40D0dWbpG53RkWuBkivfu6Kg3NDXq05FjmHD3Jx3paCjKWHgR_AQ7UmRg5hNYoO5VGLMpvM-9yqLAm6tW6rOE5y2ezx9sFwnLO2QsWQit8OpxILbLoapdDcaravgPiCI6eopfHoAS1xN2bBiORgzTwK--RvSubp_AyK_Qf9S3-sP-GK6-qxykUsQ3_JyBLSFgTo2oQyzo7UIvANfwB3CH-P5v0HuGAVRJGBE-42IufQg5CSIyYdL1YcA9BjCPY1-jY3iBo9F3-GJdh250csbEcacjgaSdRACTxPyEPjw8aEWOyjA-nUwa_aWWxDJtTm6u79TTZll52oqsmbqu12MF-AYK3iB36WjsnPZsu4xSdYVRgjf8gWN8wb2CwlU8ThE1wL-GdRSn3wrER8aZ8ck0qHKUuix0j_WuTd4Rn3SISg5G47tgSeF__swd9JrWieL2_WdYYs7iDEiAieMwN5I0SHMGQvDopPRpLDgn__5DsoTImDCYmHPixUK1gnBOivDOgjSYBGEg0SV1EfI8f5j5J36-J0N05E9MioQVvIBqLQPcFEiNB-VkaEkEwxlswIScnBFY6Uyu202b54jye0wQTuCy53jSNDN2whmduIJPA5lumxjNiLZIknKVbEkS09EPkiRSsCiF2XpLYMYGURpc-_J_tmyPLVUdbcmXnm3uobxc5O6SJJuEQeofRHmxq-wvFZk3UVNqO6-WDLAsa28bjNoG_xAo4CxQQOAaRZgnuSDS5zWyHj4dyr13Sy7Y1kabzapQPC0bz3HBMB7jfnx5cQ47e1ultpkRY_XZDSMu1TKABzRYCLZeFh6hbC319cOWzK2qA3gXxt8sJR9S2tN1eFt1pq3OKEkscDT-dCaxlPHtwnH30Ub9QRkn-NSv-NQHRbwvLPKZBBfwvlveFwBjytHMR7wl2DTIAMkAI6_YFeHXEw6ZiygXNkgtUTZ53wizNLJHmIuVvSXQJv-bgVZm9gd1uYa1xdoIoRFtzdJ-4Hoslav1GtvZSLDxylnsVUT3KiZgZ3yTJaqJcVC116upNV5NrfFqak1tJF4UY3cu1YwhdIVSg1UZI0niBH0hTObiDUklT7ah2XjrNJsij1XmBvoWNBvjvN87G5bhqq7WldGvnIUdGdzyF-g2u6yhpq1rALm-tWKTOJMEZnAuhqbcjaPpWyiv3lrxZgUjNhNvXkuJy_XSzE6p0LebmRBHLicsIn6ciTfBgnXqzAoWbKbOvJYFF1Jwdot69qMKA6V1nQyzW2YsE8Ps9GBxiDLJ09oZjM_yCn_4DKlqZUuKbCjIvJYi2aSTr8Ikdzw91NKB_6ABnackAUokIvYClfnDJ0S112pJiA31mVcSQv1lmbtM7gLpKykMbl1DMPzDXDHufB4RbMfq_2ji-gz3QW-CHOv0mhXc2I9eYw-GC7FXmo2pDa0DEW0-qj3F29lO1I9cqw6-BQGennu9F0o23t4lG2-tZPMMyBcqNt7eFZvlyt8O5gv1mpqR_eFcLGhtOdvgfiPQysqOgf54ePgP)

The fun part? No screen shows you how many rows a segment or a query will process before it runs. And nothing stops when your credits run out - usage carries on, and you pay for it as overage. To hear about it before the invoice arrives, set up [Credit Consumption Alerts](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/).

The estimate is on you, and it starts with what each feature counts. With some, you pay for each event, change or call. With the others, you pay for the rows they process, again on every run (an incremental mode can narrow them down).

![Data 360 features in two groups. The first group counts each event, change or call: streaming (each streamed event or record), identity resolution (each new or changed profile) and a real-time data graph (each event and API call). The second group counts the rows of each run: batch transform (rows read or written), calculated insight (rows of every input object), data graph full refresh (rows of its source objects), segment publish (profiles and lookback events), batch activation (rows of its profile object) and query (rows read, not returned).](https://mateuszdabrowski.pl/img/article/article-image-d360-credit-units-light.webp)

Diagram: what each Data 360 feature counts. Batch ingestion is left out, because Flex Credits don't bill it. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1VhbT9swGP0rnnkBlla5tGmbh0mj0Alp0xhMYtLEg9s6TUSWVI5DKVP_-47tpHRcBhVoCTy0Td3Y5zvnfJfwm17RwLEowxt12p7d9qhFPxiEjHi-HZBFxCThbBKRkDNZCE4mWZHKHD9UmJmYRLEEmVjBVyWXXxThVSCf1JFDGvw0B08ils54dX8loUXn6mfXNOjYFl3SwO0AYK6-W9Cgb_ctGgFrx8W3NzSw1VFpwZKz-AYnSVHgoCOcQXMpOPuF_Yo0Dpd4x2UikYf0AoGq_Q7US4izxWzMdh3Ht4jjOuqlZxG7bXf3cNcp1nd6nd6gN8LVuaYJW2eX_JDlERMCtg-oTzpYbWPVtfABb4CXqP2_Y3WoiTLkcZUFFjHBk0yQCUsS3HKtIjUB9yw6wha-RffV1raNZQXziondVkvCSa25gNxiuUdXq5Vl6FzHe9_xFn33F98Vw745sOdvMOx6vmbYLwl2bdve5Asx9nWIfQNqxznsecNBxdT6SjGFHb6qeyLBw9Jpa07ONFyVbo9EuzPSf1RDpGBpsmu3u2SfRKRFtDSKiXPB5iVy85sFVt3Onrbg9WfUAE2-lo0nSTzP49zYBMTRcYXmSEljGORTo5HSRvBJhgpg0as4j8dxEkuFRV8k3IimBL8H8D0ZKAQ_tCyorWWMnbuRvTSCtfiVx5-vvef69Yl_PAXBIBME51lS6DLZGBukfKHzUlM2Jeh3YazVbroJ1gVuGx90-_36fHAKxC0FWbcqMgMLUXOMYMoApgDy8eS4qtONN0GRPtlSnUH_gZ7q6k77z54qBUvzEJMQ9ozTPJ5FKqBKtpybcdSqph91NAZMsayt5cqIE5EtcpKFpv2CntdotptEPJZrpRJ3mq3btV-SaCP_wOt2K5LWV08l2gGTCH4T9cM55gydI9f5Pzl2qnRBzZqqarsQsZQ8ffUEWwf0agl26_tnCl912nqUHyJOPLdIdLJb5A0RXyXlFcoDkM0LDFzmYaz5FqgK3jMNULXYegxwuO6sJCySBBkXYuqKGuWCGKXaPFKXJsjfgAtu2912HcDz3BpscGbQknkxTuKGyH9iRutcz1hJll2O2eTSjF1vwQAbU86WraAeC5ghYOM_U00rAeWj1ttpBGa43boR1CP_txJsgyY_i6SZxCdZiJRPmyz4xWr1Bw)

This article covers the features that load, process and read your data inside Data 360 ([flows and sends](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#sends-flows-and-reports) in Marketing Cloud Next read it too).

### One Org, Two Bills

To show you what is at stake, I will use one example org through the whole article. It holds 16 million profiles. Its web and app events add 5 million rows a day to an engagement object that keeps 90 days of them (450 million rows).

![The example org to scale, with one square for every 5 million rows. The profile object holds 16 million rows, drawn as three squares and a fifth of a fourth. The engagement object holds 450 million rows, 90 days of web and app events, drawn as three rows of 30 squares, oldest first. A frame marks the bottom row as the last 30 days. Its last 7 squares have a border for the last 7 days, and the last square, in blue, is the newest day.](https://mateuszdabrowski.pl/img/article/article-image-d360-example-org-light.webp)

Diagram: the example org to scale. One square is 5 million rows, or one day of events. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zZxLb9tGEMe_Cste7IIWuO-VDj3k4V7SB5oAPRSBwTiUZFS1BEqOYgf67p3lUIJkqZJmkWTnQlkP_vXb4X9n6MHYX_JP-UAUeQUPueipsqfyIv8ZCatM2XKQLcZ1Vn-uQhizaTMqssU0m99Wkxo-GaCr5nZ8t4BoPjThpS6Yv4aIr1fyS_jOl_ngb_xmULmZ1KObslP4OOy9qUf1_Ud4Pgsf_ZwPdFnkj_lAaqB8Co8lvFCFN-fLanE7Dj8N4dwfr-0LZQyc-efOs79gXXDqJHzuHbxjsn_vJhO4LFkzXc7z1WpV7MKIIzCyPJdGvHLqZX9Ns3kGNHKb5rd6CbsdrtPjARJ5hERFxuV_Sd5UwOECyaGgqGNXyJ-Jsmiq-_msakIWOAtHlYd4IP8MQ5LskNZbf88yNvDMw2vLfOBLX-RAIsoSKcvg0PuHavL27gkMumgewJ-vwZr5rPXjrDXCrL0Is5sGrlL-vlvVi_WCmtGH6kIIW2RCinBwRVb2SnO5Xp7Tru-uOxcCzKKZ_lO_qubjqmngkg9ym2l4twfvygJ-gIftIPyBK82mbZIaZMLumrdoPakx-q7Ir0HAFvlPQbgMiwiQn6rm4upqAennatZAjmgeL7cCOttsvt0cWeQ_7Id7HWCLXwkr34qwLNsAyy6-sFXK7XjBGlW7RFWcs19_D-eMm3rYJahNTHbYBZ3d95mwSzq7EFwC3-4HOr86FHz9vfEDXR3uRU6mENG3h3KI8adySN1uq7o1aN1e6rrNofWNbo-mPdr26Nqjb499PKs7Gc8WeLrA8wUKCFQQKCFQQ6CIQBWJKrJjQBWJKhJVJKpIVJGoIlFFoopCFYUqqlsKqihUUaiiUEWhikIVhSoaVTSqaFTRXURQRaOKRhWNKhpVNKoYVDGoYlDFoIrpAosqBlUMqhhUMUGlrWhQXGBd3z2fv74fwS1auGPfpHRtyp2cnl30sehl02G2rD9kcA-awZ1Uhoa9_Bo5vz6Z8ze741nGl9onTTz1yYy_R97l-_Tkkkq-zvbp0RUZXXGJuiajs7G6IaOz8bqloks2XndkdDZe92R0Nl7vk9HZeF2Qi6liY3ZBLqeKjdsFuaAqPncx5Iqq-PidXFI1H7-Ta6rm43dyUdV8_E6uqpqP38ll1fDxO7muGjZ-l-S6atj4XZLrquHzeyq5rlo2fpfkumr5-J1cVy0fv5PrquXjd3JddXz8Tq6rjo_fyXXV8fE7ua46Nn5X0c1f51KjR3d_06PHt3_Ts8f3f9OzxzeA07PHd4DTs8e3gNOzx_eA07PHN4HTs8d3gZOz6_gucHr2-C5wevb4LnB69vgucHr2-C5wevb4LnB69vgucHr2-C5wevb4LnB69vgucHJ2E98FTs8e3wVOzx7fBU7PHt8FTs8e3wVOzx7fBU7PHt8FTs8e3wVOzx7fBU7PHt8FTsy-NQT9fAJ-j31_wv2pHX7e7GEclVel3FqSMwrXFLrd3US8xelti9PbFqe3LU5vW5zett1cPE5vW5zetji9bXEG3KGKQxWHKg5VHKo4VHHdeD2qOFRxqOJRxaOKRxWPKh5VPKp4VPHdlD6q-P7u8DhcItteIntoKHw9lU35-6fdccpTN0Gba_msZa9Km3oSVFDRuy3CAF1S0dctewbsisyu2MRdk9n52N2Q2fn43VLZJR-_OzI7H797Mjsfv_fJ7Gz87shVVbHxuyOXVcXG745cVxUbvztyXVV8_E6uq5qP38l1VfPxO7muaj5-J9dVzcfv5Lpq-PidXFcNG797cl01bPzuyXXVsPG7J9dVy8bvnlxX7Tfw-_NuzJns5Lpqv4HfI9nJddV6NnEn11Un2MSdXFcdH7-T66rj43dyXXVfxe_H_x3YUfb3q9V_)

Let's see how its credit consumption can differ between a straightforward and an optimised setup.

| What Runs Daily    | Straightforward                                  | Credits a Day    | Optimised                                 | Credits a Day |
| ------------------ | ------------------------------------------------ | ---------------- | ----------------------------------------- | ------------- |
| Web and app events | Streamed into a real-time data graph             | 1.25 million     | Streamed, with no real-time graph on them | 17,500        |
| Engagement insight | A calculated insight over the events, every hour | 432,000          | The same insight, once a day              | 18,000        |
| Ten segments       | Published daily with a 90-day lookback           | 233,000          | Published daily with a 30-day lookback    | 83,000        |
| Profile data graph | Refreshed daily with 30 days of events           | 6,640            | Refreshed daily with 7 days of events     | 2,040         |
| **Total**          |                                                  | **1.92 million** |                                           | **120,540**   |

*Flex Credits at the Base tier.*

The Base tier is the most expensive one. Flex Credits get cheaper the more of a usage type (like streaming or segmentation) you burn in a month. But even with the lower tiers applied, the straightforward setup costs you about USD 120,000 a month at list prices, and the optimised one about USD 14,000.

Same data, same campaigns.

The trade-off? You lose the sub-second profile on those events, your insight is up to a day old, and your segments can't look back further than a month. Need them for your use case? That's fine, but there will be a price to pay.

A single change to a match rule is the same. It reruns identity resolution over all 16 million profiles. That's 1.2 million credits at the Base rate, or about USD 5,100 once the tiers apply.

### What Bills in Data 360

| Feature                                | What It Counts                               | Data Services | Flex Credits | With Profiles            |
| -------------------------------------- | -------------------------------------------- | ------------- | ------------ | ------------------------ |
| Batch ingestion from Salesforce clouds | Rows ingested                                | Free          | Free         | Free                     |
| Batch ingestion from external sources  | Rows ingested                                | 2,000         | Free         | Free                     |
| Streaming ingestion                    | Rows streamed                                | 5,000         | 3,500        | Billed                   |
| Identity resolution                    | New and changed source profiles              | 100,000       | 75,000       | Free, billed as profiles |
| Batch transforms                       | The higher of rows read or written           | 400           | 40           | Free, within the limit   |
| Streaming transforms                   | Rows read                                    | 5,000         | 3,500        | Billed                   |
| Batch calculated insights              | Every row of every input object              | 15            | 40           | Free, within the limit   |
| Streaming insights                     | Records processed                            | 800           | 3,500        | Billed                   |
| Data graph full refresh                | Rows of its source objects                   | 400           | 40           | Free                     |
| Streaming data graph                   | Changes, once per level of depth             | 5,000         | 3,500        | Billed                   |
| Real-time data graph                   | Events and API calls                         | 70,000        | 250,000      | Billed                   |
| Segment publish                        | Profiles and engagement rows in the lookback | 20            | 50           | Free, within the limit   |
| Batch activation                       | Every row of the object behind the audience  | 10            | 60           | Free, within a soft cap  |
| Streaming data actions                 | Rows created or updated                      | 800           | 3,500        | Billed                   |
| Queries                                | Rows read                                    | 2             | 3            | Billed                   |

*Credits per million rows, with Flex Credits at the Base tier. Flex rate card updated on 15 December 2026, Data Services rates as of 27 November 2026. From here on, a figure is in Flex Credits unless it names Data Services.*

Which column applies to you depends on your licence. [Data 360 Licensing](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/) compares Data Services, Flex Credits and the Profiles add-on (a price per profile) in detail, with the rates of every monthly tier and the break-even that tells you which one fits your org.

A low rate doesn't always mean a low bill. What you pay also depends on how many rows each run reads and how often it runs.

Let's say you want to count the daily web and app events of each customer in the example org.

A batch insight costs just 40 credits per million rows. But it reads the whole object, and you pay for all 450 million rows even if the count needs only the 5 million from one day. That's 18,000 credits for every run.

A streaming insight costs 3,500 credits per million, almost 90 times more. But you pay only for the events that arrive, and the 5 million of one day cost you 17,500 credits.

![What a batch and a streaming insight read in the example org, with one square for every 5 million rows of the engagement object. The batch insight reads the whole object: all 90 squares, 450 million rows at 40 credits per million, 18,000 credits a run. The streaming insight reads the new events: one square of 90, 5 million rows at 3,500 credits per million, 17,500 credits a day.](https://mateuszdabrowski.pl/img/article/article-image-d360-insight-reads-light.webp)

Diagram: what each insight reads in the example org. One square is 5 million rows, or one day of events. Flex Credits at Base rates. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zZxdbxvHFYb_ynZzkxT0YOfM5-oiF07i3rQokBRoiyII1hZtEWEkY0lHdQL9rt73l3WWpGSd48Tx8EzQ98bykCL5PLvkvMsX0Pm5_7G_sKt-Kj96a9xgXL_qPz8STp2Lw0V3ezXtu6l7Pu1fXHXl0JT_7_bzevqhHLJuc73bvLrad2V9WR65SEzzi6vNvhzdN_O63HQ6uH9ZzsC92Z8Whi_6i38dScqTfLddv_puOD3D5Uvz5_Wr9fXyjK-XX_13f-GHVf-2vyBfqH9afg7lhmm5c3e7kC3_e1ke-4n9MrkvxvLIr9nq78WzPHS7_N7fyj1fF-CDzfPNdru-7O_u7lacxn6AhuhjcZ7Fpy6Ee5yHlcQpb_LjMeQch4N-4rh_r793TOICsVtuu-0v3Eirvry8jckMzvtMKeRIQzqCDssJuX4zbb_Z_FTOx35-U07HV-VMvHu5w2l4t7JsRWzl2MqzVWCryFaJrTJbjfzVBQynsRzHch7LgSwnshzJcibLoSynIk5F4hhxKuJUxKmIUxGnIk5FnIo4leNUjlM5ceo4leNUjlM5TuU4leNUjlN5TuU5ledUXryjOJXnVJ5TeU7lOZXnVIFTBU4VOFXgVEG80TlV4FSBUwVOFThV5FSRU0VOFTlV5FRRfP44VeRUkVNFTpU4VeJUiVMlTpU4VeJUSWwLnCpxqsSpMqfKnCpzqsypMqfKnCpzqix2K06VOdX-Zj9t2S3Pp91m1397Soen98Ewv3o-fWptXHWW7PJPWnWDGcJn91GRfBrTs1NUlP19P998v_5y2l1N81yuuC762C0WptxbdvzV8uNxoDw9xPUpni8O2bLr9lfrEuflgqO7OV7_rA5h5o9Zllb9syU4Vv0fl6cflgO8oP44zZ8-ebIvFzJPXs_lamN--9kvxdRDfPOrrlX_BxFm9_EVj69bDsKj_LLDMb6GU7AOD8F6OHRF92hLq4-J-78uj7ma1y9P1zsPh-cXBWylQAomEJgDVTrk5TIBzMFVOozZhADm4CsdrC2f_gQmEWolyJowgknEWgnnjAVzSLUO3puItjXlWokQjUXLiLFWonwPixEt6Gqj2qbRWLTdydbmtR0HE9G2J1ub2DSQIbQNytZmNllnEtoOZWtTmygYgruMrY1tctEkuD2qNrfJZ0MZzaI2uSmMJsHtUbXRTckaB7dH1WY3ZTIZ7csR1WY3jd44tD2KarPbDcFktD2KarPb2WQc2h5FtdntKBu0LYpqo9v5wXi0LYpqo9sFa0a4Lao2ul10xqM1OFQb3S55M6J9SaLa6HY5Gg-3RdVGtxvRFNy59TglEwhFQlGRQ3koanIoD0VVDuWhqcuhRDSVOZSIojaH8tBU51AimvocSkRToSOJeE2LDiWiKdKhRDRdOpSIpk6HEtE06lAimlIdSkTTq0OJaKp1KBFNuw4loinYkUSCpmOHEtHU7FAimqYdSkRRtkN5aPp2KBFN5Q4lomndoUQ0xTuUiKZ7hxI5u35HsojnNvBuNINDkVA08FAeigYeykPRwEN5aBp4KBFNAw8lomjgoTw0DTyUiKaBhxLRNPBIIknTwEOJaBp4KBFNAw8lomngoUQ0DTyUiKaBhxLRNPBQIpoGHkpE08BDiWgaeCSRrGngoUQ0DTyUiKaBhxJRNPBQHpoGHkpE08BDiWgaeCgRTQMPJaJp4KFEzm7gkSzup-O8N8zvtzv48klhGs77gwfRex4PDDavyq3di3l9udnvuqmb31yXp_7H8ur7aV7G3_xzGf-3ubzcLsdSNf3mOOfnLLdDtV3p5sPQ_bDZbjc31918c7vr_vufzr9zfb2e7-_-LWN_NPYVxsf5f78-ly7ExoPpji_4MJnutLR8SXzp-NLzZeDLyJeJLzNfjgJDYgkuK8CsILMCzQo2K-CsoLMCzwo-Enwkj5vgI8FHgo8EHwk-Enwk-EjwOcHnBJ-TJ1bwOcHnBJ8TfE7wOcHnBJ8XfF7wecHn5TtP8HnB5wWfF3xe8HnBFwRfEHxB8AXBF-RHQ_AFwRcEXxB8QfBFwRcFXxR8UfBFwRflZ1fwRcEXBV8UfEnwJcGXBF8SfEnwJcGX5OYi-JLgS4IvC74s-LLgy4IvC74s-LLgy3L3E3xZ8D2eeXe66f809O4bOZf28eC76_Vtt15GEe9ajb17lEofujR7SMuHfMxDgz9O_PBk2Y-9MHsUpXUOo20z_K6pBtVqhMG1mX_XVMNVa1jfZgReUw1frUGxzRC8phqhWsOlNmPwmmrEag0_NhmE19QiVVvEoc0ovKYauVojUZtheE01xmqN7NqMw2ubftURHsbQZiBeW4_qGI9DbDMSr61HdY5Hm9sMxWvrUR3kkcY2Y_HaelQnefS2zWC8th7VUR4DtRmN19ajOstj9G2G47X1qE7zmEKb8XhtParjPObUZkBeW4_qPI9jbjMir-3XwOo8T3ZoMySvrUd1nieybcbktfWozvPkXJtBeW09qvM8eW_gtiuqjvMUYptheW09quM8xdRmXF5bj-o4T2lsMzCvrUd1nKdxaDMyr61HdZzngdoMzWvrUR3nGa9icOfX69o_PmzroarYsVRUNTuWiqpqx1JR1e1YKqrKHUtFU7tjmaiqdywVVf2OpaKq4KFUvKqFx1JRFfFYKqouHktFVcdjqagaeSwVVSmPpaLq5bFUVNU8loqqncdSURX0UCpB1dFjqahqeiwVVVOPpaIp67FMVH09loqqssdSUbX2WCqq4h5LRdXdY6mcX99DecTzG3ztHy-29VA1-FgqqgYfS0XV4GOpqBp8LBVVg4-lomnwsUxUDT6WiqrBx1JRNfhQKknV4GOpqBp8LBVVg4-lomrwsVRUDT6WiqrBx1JRNfhYKqoGH0tF1eBjqagafCiVrGrwsVRUDT6WiqrBx1LRNPhYJqoGH0tF1eBjqagafCwVVYOPpaJq8LFUzm_wMcb2iQk_H5ht9-sd_lmT-9IqsMl9l9Pb32FyH5tWdKbeOcP7wnuj-xzz_R2m9317d_c_)

Run the batch insight once a day, and both cost you about the same. Run it twice a day, and you pay double for what was supposed to be cheaper.

> **Note: You Should Know**
>
> Not everything you pay for is in the table above. Go over your storage allowance, and the extra storage is a separate charge. Segment memberships, data graphs and zero-copy caches all take up that allowance too.
>
> I also left out [zero-copy federation](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#zero-copy-federation) (it has its own section below), data you share out, unstructured data, code extension, and the add-ons you pay for per unit and not per row (like data spaces or ad audiences).

Let's dive into the details, step by step.

---

## Data 360 Ingestion Costs

**Bringing data in is the cheapest step on Flex Credits, because batch ingestion is free from any source. You start paying with the events you stream from outside Salesforce.**

### Batch and Streaming Ingestion

Structured data from Salesforce clouds [consumes no credits](https://help.salesforce.com/s/articleView?id=005132106\&type=1), whether you load it in batch or stream it. That covers the CRM, Marketing Cloud Engagement, Marketing Cloud Personalization (formerly Interaction Studio) and B2C Commerce connectors - in your sandboxes too.

Batch ingestion from external sources is free on Flex as well. On Data Services, you pay 2,000 credits for every million rows you load that way.

With the Web and Mobile App connector, or with the Ingestion API in streaming mode, you pay for every row that arrives. Flex bills those rows as [Streaming Pipeline](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5) (its usage type for streamed data), at 3,500 credits per million.

In our example, 5 million events a day cost you 17,500 credits a day. Before anything reads them.

> **Note: You Should Know**
>
> A sandbox can start billing as soon as you activate Data 360 in it. The data streams copied from production [begin ingesting at once](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_billing_considerations.htm\&type=5). Even if that ingestion is free, everything it triggers burns production's credits, at 80% of the Base rate (the Flex rates in the table above).
>
> If a sandbox doesn't need a stream, turn it off before you do anything else there.

### Ingestion Optimisations

#### Send It in Bulk

The Ingestion API can load your data in streaming mode or in bulk. On Flex, streaming costs you 3,500 credits per million rows. Bulk counts as batch ingestion, and batch is free.

If the source can wait (like nightly orders or a product catalogue), send it in bulk. Keep streaming for the events a use case needs within minutes.

Let's say you load 2 million order rows a day. Streamed, they cost you 7,000 credits a day, or 210,000 a month. In bulk, they cost you nothing.

The trade-off is the delay - in bulk, the rows arrive when the job runs, not when the order happens.

#### Filter Before You Ingest

A filter on a data stream saves you nothing where ingestion is free. But it lowers the bill of every later step that reads the data.

Just bring in what your use cases need, and leave the rest in the source.

Let's say you load 2 million contacts that nobody markets to. On its first run, identity resolution costs you 150,000 credits for them. Then every segment publish reads them again, for another 100 credits.

With the ten daily segments of the example, that's 1,000 credits a day for people who will never get a message.

That tip has a catch for CRM data. A Salesforce CRM stream has no generally available row filter. The feature is a pilot, and a stream that uses it [loses streaming](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_streaming.htm\&type=5). A data space filter [doesn't stop the ingestion](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm\&type=5) either. So for those contacts, the filter that works is the one [on the ruleset](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#filter-what-you-unify).

On Data Services, you save on ingestion too, because batch rows from external sources cost you 2,000 credits per million there.

Pick an incremental or upsert refresh mode for those loads - a full refresh [loads everything again](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_ingestion.htm\&type=5) on every run.

### Zero-Copy Federation

With zero-copy, the data stays in your warehouse and Data 360 reads it there. Flex doesn't charge you for that access. But you still pay for whatever uses the data - 3 credits per million rows for a query, and 40 for a transform (Flex calls that usage type Prep).

You can run it in two ways:

- **Live** federation sends the query to your warehouse. If the warehouse runs the filter and the count itself, Data 360 should process only the result, not the rows behind it.
- **Accelerated** federation keeps a cache in Data 360 and refreshes it on a schedule. The cache then behaves like ingested data.

What each of them costs depends on your credit model.

| What You Pay For     | Flex Credits                       | Data Services                              |
| -------------------- | ---------------------------------- | ------------------------------------------ |
| A live query         | 3, for the rows Data 360 processes | 70, for the rows retrieved from the source |
| A cache refresh      | Not settled (I budget 40)          | 2,000, as batch ingestion                  |
| A query on the cache | 3                                  | 2                                          |

*Credits per million rows. The usage types are from Help's [billing page for data federation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm\&type=5), the rates from the rate cards.*

In my tests of live federation on BigQuery, the filter, the `COUNT`, the `LIMIT` and the `GROUP BY` all ran in BigQuery. Data 360 processed only the rows that came back. A count over about 435,000 rows processed 1 row, and a filter that matched a few dozen records processed exactly those.

![Where a live zero-copy query runs, in two examples from a test on BigQuery. BigQuery counts about 435,000 rows, and Data 360 processes 1 row, the count itself. BigQuery filters the same rows, and Data 360 processes only the matching rows, as many as the filter finds.](https://mateuszdabrowski.pl/img/article/article-image-d360-zero-copy-light.webp)

Diagram: where a live zero-copy query ran in my tests. BigQuery did the counting and the filtering, and Data 360 processed what came back. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1VfbTttAEP2V7dKHQDfR-hI78QMSBNKXUtSWikoVQptkE68wdrR2rlX-vTNrx80FWgoRlzzY2tvMmTNnJutfdEwDi1EBL2rVHF5zKKOHOUJBHI8HZBJKLYkgkRpLMpc6qXaT4YyAgPSM6FGcwgkEL3Q3VBmwOtISpgpSz5D5ZUQf0XeLBj9zBPPudcEnW8smo0PcOKWByxmd0cB2AWuKcxMaOE2b0RAmzeycBhydxSMRfVNz8JXpEbg6BS9_HFx3kxFokK3M9FWUQTquIHg0fIyPPoDQg46oWJbHiGVb-PAZ4TVe34fTX2F9z3f9pt-G0aWhLs10ciNPRBoKraEUAuoRF1ZrsApAGb4AZ4T2LzDhavDFUFdZJxTtTzHUPGKf0TYc9Rg9QJOcwzLCGwtdqVYzUFV1qCH1Gg4uFgu2wWgZ8HYZMPpug_sl217u2_dW2XZdw7Zn52TbnPNVyiDMhomykePba3vHTr2-JKscIVlg4RzPhFr2CwGWtLTOv3--IMlYaiI6ySgjrlNn4IvoZIIKu5OMPatlndoWNbBpV0TdCq_VyQEJSZWYjCFRl1oMi2jyPRNYtd19I9LpJ2gXLUMWZlNGkRqmKs1lBLzSTokQN8keUTFZ5hAsjFWqOipSGSIwg0jmmcTsb8H6QJro9wdmJYPmW0TmbsbzVNx3KKIQ_KMkYdUbL6CJtkGciyILJUnFrXw9esjRvUVB9KCv399y695Tey7aX-24ZvxS_Xb5R7aj9roW218qqeC4ZLXBd9BbrRPfaTWXxJSjf9WRhUVDivub7N1bPW3ze57quYB6NjQSlaUy6u-8cspgdl05D2qk96T_iX30kfk_j6OZaaC3IoM7WjwwTfSVCeIoBXjxjIjUQM1JhlfcS9-GNqL1tlB8RdTAwA016XU4BxPlZXz7rjZMNB7FV1WrQZit3dc3m8_q7kj2zeb3uPnQyPJMxKHIAAXOd5fz8OEV90zGj3BKi54aQTQNTIURXoyPrb5rb0S6XgL_EWp58GGx3rn9OYK9Wix-Aw)

The warehouse still runs the scan - look at its bill too.

With acceleration, the cache [refreshes in full by default](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm\&type=5). You can switch it to incremental. Edit the stream after you deploy it, and pick the datetime field that marks when a record changed. Make it a technical timestamp that only ever increases. A business date that can move backwards can send the cache back to full refreshes.

Even Salesforce doesn't know whether a refresh is free or billed on Flex, so I treat it as billed until proven otherwise (as Prep, at 40 credits per million rows).

Let's say the example org accelerates its 450 million events. Each full refresh would cost 18,000 credits. An incremental refresh would take only the 5 million rows of one day, for 200 credits.

On Data Services, the same full refresh costs 900,000 credits, because it bills as batch ingestion and not as federation.

### Zero-Copy Optimisations

#### Aggregate in the Warehouse

With live federation, let the warehouse count and filter, and bring only the result into Data 360.

Let's say you want to know how many orders a customer placed. Fetch the orders to count them in a flow or a transform, and you pay for every one of them. Ask for a `COUNT`, and Data 360 processes one row.

But test it on your own warehouse first. If your filter can't run there, Data 360 pulls in the unfiltered rows and filters them itself, and you pay for every row it pulled.

[Check the rows processed](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#query-monitoring) of one run. If the number matches the rows you got back, the warehouse ran the filter.

On Data Services, check the bill too. A live query bills there on a meter of its own (the rows retrieved from the source), and I haven't measured that one.

#### Accelerate Only What Changes Slowly

On Data Services, acceleration saves you credits if the data is read often and changes little (like a product catalogue behind a dashboard). One full refresh costs nearly 30 live reads of the same rows (2,000 credits per million against 70).

How fast the data changes decides which one wins. In [Salesforce's own examples](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm\&type=5), 100,000 rows of a million-row object are read 20 times a day. Live, that costs you 4,200 credits a month.

Cache the object and refresh it incrementally. If 10,000 rows change a day, the cache costs you 600 credits a month (after 2,000 to fill it). If 10,000 rows change every 30 minutes, it costs you 28,800.

![Salesforce's two examples for a million rows on Data Services, with one square for every 600 credits a month. Slow-changing object, 10,000 rows change a day: live costs 4,200 credits a month, 7 squares, and cached costs 600, 1 square. Fast-changing object, 10,000 rows change every 30 minutes: live costs 4,200 credits a month, 7 squares, and cached costs 28,800, 48 squares.](https://mateuszdabrowski.pl/img/article/article-image-d360-cache-vs-live-light.webp)

Diagram: Salesforce's two examples for a million rows on Data Services. One square is 600 credits a month. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Vjbbtw2EP0VVX1JCpngDG_SPvQhTt2XFAWaAm1RBAt1LXsX3diBVrbjBP73DvcWjZ24Jms405fVjm48Z0idw5mP5WU5gaps6VCCMlqZsiq_3yBsC-P1pGiL1fL8qqCk0N-TdjUU5-vkVcVycdmtz8_a2bw7picjibafzRcD3XDRd3Rqm9yf4gzsmP0YMRyWkz83SGaX02V3OtXbFxyfqFfdaXcWX_gu3vm-nFhdldflBC2B_hCPmk608eLqqh1m8_jvhJ799si_MM7Rk7-w6DeiSY8u432_0pVXBL28ubmpGAK4BwE8GAK8DOaw2UHYR7chHG6SxkDETG8x7Jb2nRz4CGAVz12VE9NgVdLQEFA5R78WTGgMaLdBqeMEnF20y9eLD5T_ob-g9P9Amd-NNh1i2neBnvIIWIQsMiyyLHIs8qNoGL8SaLg32yS-2OWvP_2rfQbgqwIQ4k-oCq20e77LaLChCUfbjFIqhv787-5lu5q3fU9aNCl9EdEoukrJqeJhnPfXNPKkAF1prYv-_GpVzObt2SmtZPpurun-93FyN3MdqvKInvdV-V18r47ZiRgv2_7ZwcFA3_bBu54-wP76-d2J3KT2jnBV5TdssnfT6zdjEvPx_Fq7nl_E7arT-1XH1vKksBVdK2Z9d7wYVsTlLUnhnF7_exx_IJ2n_39EsVscHy_jsorE7IaYTSSmpyNmI4X9N2oWR9RoBtYrV99htl4KNH2b2cPqIV_2z_GZed-dbJVtn53Pwock-MEph8IYYBKDOihthDEwSQyamvRNGAObxACAVCwIo-DSKCAo1wij4NMoGKNAFIMBclzCGzW2e-MSTWOz-5gU_slMAzJNo25Iff_DTN2_HXvgTMV975c3Zs4_8s4sDrffma2D_c5sGwGLkEWGRZZFjkV-FA3jVwIbDqb8GrLIsMiyyLHIsyiwqGZRw0e_BYajAQ4HOB7ggIAjAg4JOCbgoICjQo4Kb-WIo0KOCjkq5KiQo0KOCjkq5KgMR2U4KnNr6jgqw1EZjspwVIajMhyV4agsR2U5KstR2VsriqOyHJXlqGx4-oriiIb-bEXRXXb9dWF08XZxdjF0q0cqLj6pw5dtYytYe4mq9f-huhhJ3T1G8SVuX9_QR-KcgL8BQfXFyFEeTsFpI6jAGNlgAgWwgiqMkXcnUEAvqMIYbTgSKJggqMIY7ZISKNhGToXxaWeXbhWPVWJgXdVPZh6Qax5iyoztbjvPPySxyLcQSSzyXUQSi3wjkcQi30sksci2E0kkQhoJr5UXKFF1GouACqw8Fk0ai9oo7wWaXppxu8YpEKhRkGbeXnvlBYoUpLm3h1qhQJmCNPv22KggUKcgzb-9BYUChQrSDNw7VEGiUqU5uPdWUQ0kj0aah_vgVJCoVGkm7uugjESlSnNx39SqFlguYZqLB9DKCFQqTHPxgKBqgUqFaS4ejFFGoFJhmosHa5VAocI0Ew_OKytQqDDNxIMPqpEoVGkmHkKjrMDGDqaZeGi0agRWTZhm4rVGZSUKVZqJ1xK7CSavgY4alDZSOGR30GXRyG6hy6KR3UOXRSO7iS6LRnYXXRaN3Da6LBbZfXRZNLIb6bJoZHfSRdGw2Z10WTSyO-myaGR30mXRyO6ky6KR3UmXRSO7ky6LRnYnXRaN7E7616Tx5ubmHw)

On Flex, live access is already free, and acceleration can't make it any cheaper. What you buy with it is speed (and fewer scans in your warehouse). I expect the refresh to add to the bill.

On both, match the cache schedule to how often the source changes, and use the incremental refresh. Just plan a full refresh from time to time, because the incremental one [keeps deleted records](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm\&type=5).

---

## Data 360 Identity Resolution Costs

**Identity resolution has the highest batch rate on Flex, 75,000 credits per million source profiles. You pay for each profile once, and then again every time it changes - or when you change the rules.**

### Source Profiles

You pay for identity resolution per [source profile](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5). That's an individual with all the related records the ruleset uses (like contact points and party identifiers). Change five fields on one Contact and three of its email addresses, and you still pay for just one changed source profile.

On the first run of a ruleset, you pay for every source profile. On every later run, you pay only for the new and changed ones. (Deleted profiles count as changed, and so do profiles suppressed through the Consent API.)

For the 16 million source profiles of the example, the first run costs 1.2 million credits. After that, a day in which 1% of them change costs 12,000.

What if a source runs a full refresh? You don't pay for all of it again (at least on the identity resolution layer). Data from batch and zero-copy sources is [preprocessed](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_processing_frequency.htm\&type=5) first, and a record reaches the ruleset only if it differs from what the ruleset has already processed.

> **Note: You Should Know**
>
> That comparison covers every mapped field of the objects in the ruleset, not only the ones your match rules use. Map a sync timestamp that changes with every load, and every loaded profile counts as changed. In our example, that could cost you the full 1.2 million credits again, load after load.
>
> Keep sync timestamps, and any other field that changes with every load, out of the mapping.

Does it matter how often the ruleset runs? Less than you would think. It [processes a source](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_processing_frequency.htm\&type=5) as often as every hour or as rarely as once a day, depending on how the data arrives. But you pay only for what changed since the last run, so many runs in a day cost you about the same as one.

Unless a profile changes several times a day - then you pay for it in each run that sees a change.

> **Note: You Should Know**
>
> Streaming your data in real time doesn't let you skip the run. [Real-time identity resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_type_compare.htm\&type=5) matches an active user to a unified profile that is already in a real-time data graph. It uses exact and exact normalised matches only, and with no match it returns nothing. That graph gets its unified profiles from the scheduled runs, once a day.
>
> So a record that is new to Data 360 still waits for the ruleset, and you still pay 75,000 credits per million for it. In my tests, the real-time layer joined two brand-new records once and didn't another time, so I wouldn't count on it.
>
> It isn't a cheaper route either. Real-time matching needs a real-time data graph, where every event and API call [costs you](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#real-time-data-graphs) 250,000 credits per million. The scheduled run bills on top.

What multiplies your bill is the number of rulesets. You pay for the runs of each one, and a second ruleset over the same profiles doubles the cost.

The same goes for a second data space that unifies the same people, because each data space's ruleset [bills the records left after its own filter](https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_aware_features.htm\&type=5).

![What identity resolution bills in the example org by number of rulesets, with one square for every million source profiles. One ruleset bills the 16 million profiles once: 1.2 million credits on the first run, then 12,000 a day. Two rulesets bill them twice: 2.4 million credits on the first runs, then 24,000 a day. Two data spaces with a ruleset each, set apart by a line, also bill them twice: 2.4 million credits, then 24,000 a day.](https://mateuszdabrowski.pl/img/article/article-image-d360-rulesets-light.webp)

Diagram: what identity resolution bills in our example, by number of rulesets. One square is a million source profiles, and the daily figure assumes 1% of them change. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Zxdb9s2FIb_iqbdtINK6PCbudiAtetuOhToCmzDUARKrDTGPKeQlKZpkf8-0pIVkp6TUnKQ017Efi3Leh_x4-QlnX7JP-ZHUOSVfciBsJKwvMh_7B1WGZPlUbZc2OZbdtdZU7cXq0uHlp1cZ-sNTnZxljWXtuvWXWvPdBBVc3q-7OzdvWxq-9Jwc39zLbAl-9V5eJ4f_d07adrjVf1-OH1xRl7V7-v1wuoP7n2f8iNeFvl1fkS5tfzZPZb2hcodbK-q7vTcPTuz534PLxR7buyZbwL1h4W0p67c-9460uzf5WrlQPr2zGzfPnMDsMhO7IF6kd_c3BSjOdfDiqC_7ViTzlrrXruy_gQjjBW59UXZ4Ll0d2J9Wa1-X362N6JrLu19-MXeguECx11pP3V4Xh4HAnxBfcF8wX0hfCF9oXyhfWGCi4YWAg8QmIDABQQ2wPPRXXTV6laeVO2yzd8NDfnztg2b9yfVEwBZZEDB_VBFVpJSPN22quLKqJdDq9qb3jUX_9Qvqva8aho7FR3lMnMWiD1KC_vEPvht_3pdb3usPfjJ9aa-c6kif2nfLIv8B_chpeN3hj5WzZNnzzo7jp99aOxga66f7nSPvvV25qgi_87vQds-I_srWki_05TCdhrvH-87EB36fDn2-RHlzYjxp7tyZydz-_wvN6MtF4uVu6Qj4j0RTyPq--DuLHoPE6ceE5QbBih3GDbNbZuobyFafM3wfe3OOW_qs2HyGu_D_5mHFPNKkZLi8k9T_Bs7QJDdf5biH0pGSoULgCcBgCSlwQUgkgCoIQC4AGQSAKcEGC4AlQQgBHHFBxOATgKQmoDGBWCSADQQZFUAkmowGE4oNoKkQkxLRSi23ySSSjGlJaHIShkkFWPKGKHIahkkVWPKJWHIihkklWMqzCZB4iHYhrfEjEMpn5dx7JQ8hvXTpl4sN-sMd-adaQmuj6PpgFzPA3y5bNrOJtJ1kXXn9doG3sK-K6uyhQ2zB0923dXF3qUMBmrb6eYtZ9iLjMsZ7vm4nNEL8AX1BfMF94XwhfSF8oX2hQkuGloIPEBgAgIXENgAz0fnfQb4hHAcHKG-YL7gvhC-kL5QvtC-MMFFQwuBBwhMQOACAhsB4e2CjZOPtGDz9urCX2I8xIrN2EH3D_Z-oIxDg8M4Hx9o1SaDBxnd96_b7Cd7_EpzO0F8PYDghAlcADQJQNppV-ECYEkAuiQcl3-e5N8wwikuAJECwEtJOLIWkEkAYAiXuABUEgCjhBtcADoJgAsiABeASQIQmghsdSypEnMFRCArZJBUirnmRCCrZJBUi7lRBNk8BEm1WEBJJLJaBknVWFBGJLJiBknlWDBJJKpe1MHErKPoYbIOfZisA9OzjtEYGgamZx0sAJOzDhaAqVkHi__JWQcLwOSsgwVgctbBAjA562ABmJx1sABMzjpo6tjkrIOGYHLWQUMwNeugAZicddAQTM46aAgmZx0cBPdvVO8NBbM3q21hfPjN6tutuGmQB9uwbocda8ofcse6_VCd1u3eTWthOJHqAJvW_XXGfetBjlvXo4ZI00izSPNIi0jLSKtI60ib2M-OwdghxBYh9gixSQhdduFHQnRT4Dg-TiPNIs0jLSItI60irSNtYj87BmOHEFuE2CPEJqObsvmzruAu3W6XD6884o65-xOgbBw7h9g09wfI_nlnvOT4PRnQ2wF6sK3z5drje4iN9GD031EM76R9_LW_YNJKwmBApEGHQVMxOCcK0GGwVAyhiOLoMHgqhiqJkugwRCqGZkRpdBgyFcNIgo9CJVKo0hDN0GHoVAxKiRboMEwqBhNEI6x-qVVccU00vvIHqWVcSSAGX_2D1DquFCcGXwGE1EKutCIGXwWE1Equy5IYfMUDUku5Bmyd6p6d-jvzxqE268N0RR8sXcGsdPX4q43B6sfUdIUIY066QoQxJ10hwpiTrhBhzElXiDBmpCtEFHPSFSKMOekKEcacdIWp-s1JV5g45qQrTBxz0hUmjjnpChPHnHSFiWNyukIDMWzZDRCvehXbH0395P43uqo9rxd7IoiEncC1YXO4G6K1--Hv6N2f_-799sJdoejb-AJDsDk6GfWb-BrDu5ub_wA)

If you have the [Profiles add-on](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits), none of this consumes credits. You pay per [billable profile](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles) instead - and every ruleset adds to that count as well.

### Changes That Rerun Everything

[Some changes](https://help.salesforce.com/s/articleView?id=004633782\&type=1) make a ruleset process every source profile again, as on its first run:

- Changing a match rule or a reconciliation rule.
- Mapping a new DLO or a new field to a DMO the ruleset uses.
- Changing the data model in other ways, like deleting and recreating a data stream.
- Adding or changing a [filter](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_filter_records.htm\&type=5) on an active ruleset.

"Can you add one field for the new campaign?" sounds harmless, but it's on that list too (if the field goes to a DMO your ruleset uses).

In our example, each of those changes costs you 1.2 million credits. Five rounds of rule tuning cost 6 million - more than the optimised setup burns in a whole month (about 3.6 million).

### Identity Resolution Monitoring

Before you touch a rule, check what a full rerun will cost you. The summary of each ruleset shows its number of source profiles. Just multiply it by 75,000 credits per million.

If you have a ruleset per data space, you can get the same figures for all of them through the API (`sourceProfiles`, `totalUnifiedProfiles` and `lastJobCompleted` from `/ssot/identity-resolutions/<id>`).

In Digital Wallet, look for those runs under the Unification usage type.

### Identity Resolution Optimisations

#### Batch Your Changes

Before a round of changes, turn off Run jobs automatically on the ruleset. Make all the changes, and turn it back on. You pay for [one rerun for the lot](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_identity_resolution.htm\&type=5), not for one per change.

In our example, a round of five changes then costs you 1.2 million credits, not 6 million.

#### Filter What You Unify

You never pay for a record that stays out of unification, and a [filter on the ruleset](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_filter_records.htm\&type=5) keeps it out. Use it for whole groups that marketing will not need (like inactive contacts or test records). It takes up to 3 groups of 3 conditions on the ruleset's primary object, so filter by a status or a flag, not by a list of IDs.

Keep 2 million of the example's 16 million source profiles out, and every full rerun costs you 150,000 credits less.

Set the filter before the first run if you can. Adding or changing it later is one of the changes that rerun everything (if you have to do it, batch it with the others).

If you have the Profiles add-on, the same filter [lowers your billable profile count](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-billable-profiles).

#### Clean Before You Match

An email address shared by more than a thousand records, or a phone number like 888-111-1111, merges strangers into one profile.

Drop such values in a transform before identity resolution, or just [filter](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#filter-what-you-unify) the obviously fake data. If you repair them after the first run, every profile you touch counts as changed and you pay for it again. That's 7,500 credits for every 100,000 of them.

#### Tune in a Sandbox

Test a new ruleset in a sandbox, on a small but representative data set. You pay 80% of the rate there, and you choose how much data to load.

A full rerun over 100,000 source profiles costs you 6,000 credits in the sandbox. Over the 16 million in production, it costs 1.2 million.

No sandbox? A [Developer Edition org](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_dev_ed.htm\&type=5) with properly masked data does the job as well. It takes up to 10 GB of data and two rulesets, and you start each run by hand.

#### Keep One Ruleset

Stay with one active ruleset per primary object per data space. You can add a second one to compare two configurations, but delete the loser once you have your answer.

In our example, that second ruleset costs you 1.2 million credits on its first run. Every day it stays costs another 12,000 (with 1% of the profiles changing).

---

## Data 360 Transform, Insight and Data Graph Costs

**Batch transforms, calculated insights and full data graph refreshes all bill as Prep on Flex, at 40 credits per million rows. The rate is low, but you pay it for the rows a job reads on every run, not for the rows it keeps.**

### Data Transforms

With a batch transform, you pay for [the rows it reads or the rows it writes](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm\&type=5), whichever number is higher. If it reads 100 million rows and writes 1 million, you pay for the 100 million.

You can lower that number with a date filter or with incremental mode.

A transform that [filters on the Event Time Field](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm\&type=5) of an engagement object reads just the rows in range. In our example, filter the events to the last 7 days, and you pay for 35 million rows, not for 450 million. That's 1,400 credits a run, not 18,000.

> **Note: You Should Know**
>
> In my test, a filter on a second date field worked too, but its values were only seconds from the event time. With a filter on the last character of the key, the transform still read all 524 rows to write 53.

In incremental mode, you pay just for the rows changed since the previous run - but only from the second run of the day. The first run of each day is [always a full refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm\&type=5). Run an incremental transform once a day, and you pay for a full one every time.

Not every transform qualifies, though. [Help's criteria](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run_types.htm\&type=5) call for a scheduled run, a Replace output and changes to less than 5% of the input. An aggregation, a join, an Upsert output or a zero-copy input forces a full run every time. In my tests, the aggregation, the Upsert output and the zero-copy input each forced one.

Let's say a transform runs over all 450 million event rows of our example every hour:

- **Full mode** costs you 432,000 credits a day.
- **Incremental mode** costs you 18,000 credits for the first run of the day. The other 23 runs cost less than 200 together (if new events are the only change).

If a run reads the rows of a zero-copy object more than once, you can even pay for more rows than the object holds. But if a batch run fails, it consumes nothing (at least that).

To see what a run read, call `GET /ssot/data-transforms/<name>/run-history`. It returns `processedRows` and `runMode` for each run, with the reason when a run was full.

A streaming transform bills as Streaming Pipeline, at 3,500 credits per million rows. That's almost 90 times the batch rate, but you pay only for the rows that stream in. In our example, the 5 million daily events cost you 17,500 credits - about as much as one full batch run over the whole object.

A join in a streaming transform multiplies the rows you pay for by the number of joined objects. Join the events to one other object in our example, and those 17,500 credits a day become 35,000. So be wary of joins on a busy stream.

> **Note: You Should Know**
>
> I measured it in the run history of a streaming transform, which counts rows and not credits. Each new event counted once for the stream and once more for every object joined to it. So 50 events counted 100 with one join and 150 with two, whatever the size of the joined objects.
>
> The first load of a new transform is different. It counted every row of each joined object as well: 4,005 rows for 5 events joined to an object of 4,000. If the bill follows that counter, a first load joined to the 16 million profiles of our example costs you 56,000 credits. So check the run history after the first load of a join to a large object.

### Calculated Insights

With a batch calculated insight, you pay for [every record of every object it reads](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5), on every run. It doesn't matter how many rows your `WHERE` keeps, or how many of them changed.

The one exception is a run where [nothing changed](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_insights.htm\&type=5) in any of those objects. That one is free.

An insight can [run every 1, 6, 12 or 24 hours](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_a_calculated_insight_in_data_cloud.htm\&type=5). Over the 450 million event rows of the example, each run costs you 18,000 credits. That's 18,000 a day on the daily schedule, and 432,000 on the hourly one.

Does the segment that reads it publish once a day? Then 23 of those 24 runs compute numbers nobody looks at, for 414,000 credits a day.

In a data space, an insight can cost you less, because it bills only the records the data space filter lets through. A [segment](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#segment-publishes) or a [query](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#rows-processed-not-rows-returned) in the same data space gets no such discount.

For a streaming insight, you pay the Streaming Pipeline rate of 3,500 credits per million, but only for the records it processes.

Track History on an insight adds queries of its own too - turn it off if nobody reads the history.

### Data Graphs

You pay for a data graph (a ready-made view of each profile) when it is built, and again each time it is read. With a real-time data graph, you also pay for every event that touches it.

#### Building a Data Graph

The build is a transform behind the scenes, and [what it bills](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_processing_costs.htm\&type=5) depends on how often you refresh the graph:

- **A 4-hour, daily, weekly or monthly graph** gets a full refresh on every run. You pay for every row of its profile objects and every engagement row inside its time window, whatever its filters keep.
- **A 30-minute or hourly graph** still needs one full refresh a day. In between, you pay for each changed record four times. The run reads the change, queries the graph and updates it, and each of those three steps bills at the Prep rate. The change itself arrives as a stream, which bills once at the streaming rate.
- **A streaming graph** skips the full refresh, but you pay the streaming rate for every change, once per level of depth. It also [can't hold](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_dg.htm\&type=5) many-to-one relationships or filters.

In our example, a full refresh covers 166 million rows, and 5 million new events arrive each day.

| Refresh                  | What Bills                                           | Credits a Day |
| ------------------------ | ---------------------------------------------------- | ------------- |
| Daily                    | 166 million rows, once                               | 6,640         |
| Every 4 hours            | 166 million rows, six times                          | 39,840        |
| Every 30 minutes or hour | 166 million rows once, and each new event four times | 24,740        |
| Streaming                | Each new event, twice                                | 35,000        |

*A graph on the 16 million profiles of the example, with 30 days of events (the most a graph can hold) directly under the profile and 5 million new events a day. Flex Credits at the Base tier.*

Daily is the cheapest of the four by far. If your use case can wait longer than a day, a weekly refresh costs you the same 6,640 credits, but only once a week.

If your use case can't wait a day, check the hourly graph before the one refreshed every 4 hours. It's fresher, and it costs you less here, because only 3% of the rows change in a day.

The 4-hour graph wins only when a lot changes. In our example, that's above about 9 million changed rows a day (5.5% of the graph). From there, six full refreshes cost you less than paying four times for each change.

![A data graph refreshed every 4 hours against one refreshed every 30 minutes or hour, in the example org, with one square for every 6,640 credits a day. The 4-hour graph costs 39,840 credits a day, 6 squares, whatever changes. When 3% of the rows change in a day, the hourly graph costs 24,740 and wins. When 5.5% change, it costs 39,840, a tie. When 10% change, it costs 66,730, and the 4-hour graph wins.](https://mateuszdabrowski.pl/img/article/article-image-d360-graph-schedules-light.webp)

Diagram: a 4-hour graph against a 30-minute or hourly one in our example, by the share of rows that change in a day. One square is 6,640 credits, a full refresh of the graph. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Zldb9s2FIb_isaiQDsoBA8_JV_0ou2ymw0DtgHbMBSGGiuWMc8JZKVZOvi_71CWZHJJnFIObDYXsV7LEs_Dc_jq0P6XfCITSEmBLwSoYFSQlLzZRlgkQrNJUiTyrELs9q7JvC6uq6SY4yyvm6RYJfbU8i6xWUhbiKK-qBYNzu5Nbd_qJvdHm4Ge7Hsbwzsy-XMbyXw9XZbzKetuMLukP5TzcjVDfW0_-Q-ZSJaSOzLhEoP-bF8ZvlHYk-vbormo7NElXvviXL8VSuGVP3vqN8TES5f2c7_iGazJ-i6RbfRrstlsUi8U2BMKhy-NBd4b8S7vYxnUw7EIlvy9WN005Tq5qtu4_hfW1W0XVF_092ZH24jW9r1bDEsJKkRKMBwwfBsqs-lY3RTLXxafMRtNfYPJ-A7z0A0wbWwOumM29QS4grtCuEK6Qu1E41wP7p1h6p3hrhDkQzezb_tJrecfi1cAOk2Ag_1n0oRRpl7302ykyc15N804HU199Vf5vlhXRV2jU02ITmyMFM_yFA_wxU2GeJlcVMVqXk76yr7FSsfP2czLbeJNSs7xOp2Sb-39mKWxsX0q6ldnZw2u-LPrGpdlfff6Xg63U3zPzVLyjZvmPrF6OyLyupllCjPr_Mk2y7xLMmdDPe6o8jSTLLmoy9miWeOSnuFUpOR3G0aDzwA8_sMa4WI2W9rCsnhyiyfD8NjU4XPM9wlAyR1Au8Bs2bJ7QG0ZYOq2mePpl6z5n-w1VV1edp43TMpDwUNI8MZQxuOKn4fEn-PCiWz-RUj8wARlJi4AGQQAmrI8LgAVBMBzChATQAMj7NXww-wVHwzmOPYK4-w1zw7Izf42JiA3MNpeY4l_rL3GEv9oe_UADBUnIChxG_loByzAtN3uwV2wHWVog1sx9MGdAk9xTwlPSU8pRzXuTcAbAKb-Oe4p4SnpKXX8bllRteuXi6RZlM_UKe_S8LiXdwUxlICEvgS-kn7ZKa89i3IP5ukfuc6aCEBQkgoVGQIPQ9DoNyYyBBGGkDEqIyOQYQS5oJJHhqCCECTTVMaVhSc66D12dGgbfUTXhQNc9_TNnNMojHPdaBDGu240CKNdNxqC8a4bDcJ41z09QrWYV49ubFQuqTbPsLGxowwbm1YMG5tOgae4p4SnpKeUoxr3JuANAFP_HPeU8JT0lPKU9pTxVOap3B-dHX9_BGy3Pep-bHrO3xN2OX38ed1V1_CNEGR9PX0luySnVves8D2Yp--rnAUWgCCA6jwyBB6GICU1EBmCCENQhhoZGYIMQzCMGh0ZggpDyAQ1WVQIT2yT9vjRodskrVMjjmO7cIDtxtFYPb1N2mO70SCMt91oEMbbbjQI4203GoTxthsNgg5DyDWNjcAEERiW00xEhpCFIXBOMxUZQh6GIBTNonuyhT2djcxo9tCjjR8N4cNm8x8)

30 minutes or an hour? The faster schedule can cost you more only if the same record changes more than once in the same hour.

A single change can also reach much further than one record. Change the category of one product, and [every profile that bought it](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm\&type=5) can be refreshed.

#### Reading a Data Graph

Each read of a graph is a query, and what it costs depends on the field you search by. The graph is built around the primary key of its root object. Search by that key, and the query reads [up to a sixteenth](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#rows-processed-not-rows-returned) of the graph. In our example, that's up to 1 million rows, or 3 credits a read. Any other field costs you more.

![What a read of a data graph opens, with the graph drawn as 16 slices. The graph is stored by the primary key of its root object. A read by the primary key opens up to 1 slice of 16. A read by any other field opens every slice.](https://mateuszdabrowski.pl/img/article/article-image-d360-graph-read-light.webp)

Diagram: what a read of a data graph opens. One box is a sixteenth of the graph. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.zVjfT9swEP5XPO8FprSK8zt52MNg7GXTJJi0TROqDHGbiKip3BRWpv7vu0tS4qxoYAsJv5C7pPF9353Pl48_9JZmzKEcLpRNfXfqU4e-7xBy4kduRu4K3hBOpOA5qedg4epkIfmqIPVKLNfwBoLn8rooG8jqRgq41Sf1C2Z-z-gTxj6h2a8OwULOKrGYuf0C-Xz6WSzEMgd_hb_8TbPAdeiWZl4AYO_x6sINjg_Xd7y5LtCaw7tv2Wnsn6Tw5vnI-w704NUKf_cNnpwjC6gvuSqrSuR0t9s5IzDsP2A89kw0t1weTSZLoD65WhzvQcVBnMZnj4C6uClXq3_BtAnuwey3-UFeIkSyxnt3NEvcxKEFwkw6fC5WYbnh1UV5D0Vo5AZq8BHSTxtYfnYjtrBiZ7RF6E02mN5g-oMZDGY4mNFgxoOZDGaqhFDDKfGYEpApEZkSkmHMlsC8FFXePWjNPYnOYarjqY6vOoHqhKoTqU6sOonqpKOgYwgjDGwEgo1QsBEMoHjZb6wP-z0lF1f8iLHIIcxj-Cd2iDt1w8e3F-yKRtY34pSvCy4lHNEZjQgGmcJTzwEDLuomPH3oaofAIJICemRLmkKQlYQjRm4JJB8PgLJZE1nXDam7M9RpWyPoOiN26BmsHDn0HUZ0MR1DRzRwGE765Y6V7a5sx4Nz3qFvxg2xb4GoCwkpUXogwo7EHvD6FnUfWnR8Bhxyy8hmRZqaMLKuymuBVBlugR-IqIFBCfZPnBZlnlfYi0g06IgGzySqNNvhfHqSaaB2ux-3RH33gGi7ZaDMQVvlwNE4kr7iq4UU834-POTskAPT48Dc1EISniaJ0MZK-JokUhsrEeiR8AIbKxFqkkheoBJPfPlooI_00Pu-jSWINUnENjZDokci8GysRKpJIrKxEkxzVIfMylmtOazD0MpaaE7ryLWyFr7ux5-VtdCc11FqZS00B3bsW1WLkQjWF06pqXDiSxCCoJ4kaYNnRNwK0FCtbHp5wTRIe33J5Hmv_mU1_DPCQC1Zg99QKFmD31AjWYPfUB5Zg99QGVmD31AbWYPfUBZZg99QEVmD31AM2TO_DHWQPQQMJZA9BAzVjz0EDIWPPQQMNY89BAzlzqsRuNzt_gI)

#### Real-Time Data Graphs

With a real-time data graph, you pay 250,000 credits per million for every profile event, engagement event and API call that touches it (Flex calls that usage type [Real-Time Pipeline](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5)). That covers every incoming event of the objects in the graph, even if nobody ever reads it. Each read adds a quarter of a credit.

In our example, putting the web and app events on a real-time graph turns 17,500 credits a day into 1.25 million. And an event that feeds two real-time graphs costs you twice.

> **Note: You Should Know**
>
> A real-time graph also keeps a 30-minute graph in the background. You pay for that one separately, on top of the 1.25 million.

With a real-time graph on Data Services, you also pay for each unique visitor once a month, on a Digital Wallet card of its own.

With the Profiles add-on, the full refresh of a standard graph is free and doesn't count toward your batch transform limit. But you still pay for the streaming part of a refresh, for the reads and for the Real-Time Pipeline.

### Transform, Insight and Data Graph Optimisations

#### Run It as Often as It Is Read

If an insight feeds a daily segment, run it daily (just make sure it finishes before the segment publishes). In our example, that one setting takes the insight from 432,000 credits a day to 18,000. Your segment won't notice the difference.

Set an end date on anything you build for one campaign, and use Not Scheduled for a one-off.

#### Pack Your Insights

A batch insight pays for the rows of the objects it reads, however many measures it calculates. Two insights over the same object pay for its rows twice.

So put the measures that share an object and its dimensions into one insight. In our example, three daily insights over the 450 million events cost you 54,000 credits a day. One insight with all three measures costs you 18,000.

That works across schedules too. Add a daily measure to an insight that already runs every hour, and it costs you nothing extra (it just gets fresher).

Mind the limits. An insight takes up to [50 measures and 10 dimensions](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm\&type=5), and a run that takes longer than 2 hours can be terminated.

#### Read Less, Not Write Less

A filter inside a job saves you credits only when it cuts the read itself. Otherwise it comes too late, because the rows are already read. Point a transform at the smallest object that holds what it needs, and filter engagement data by date.

For a data graph, [filter the source objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_processing_costs.htm\&type=5) before they enter it. But check the sum first - you also pay for the reads of the transform that writes the slimmer object, on every run.

On a streaming graph, keep the objects that change often close to the profile, because you pay for each change again on every level of depth. In our example, one more level between the profile and the events adds 17,500 credits a day.

![Levels of depth on a streaming data graph, in two cases. With the web and app events directly under the profile, the graph has two levels, and each new event bills twice, 35,000 credits a day. With one object, a device, between the profile and the events, it has three levels, and each new event bills three times, 52,500 credits a day.](https://mateuszdabrowski.pl/img/article/article-image-d360-graph-depth-light.webp)

Diagram: levels of depth on a streaming graph in our example. Each level bills the 5 million daily events once more, at 17,500 credits. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7VddT9swFP0rd2YPwNLKSdok5AFpg7EXENM2iU0TqtzGJRFZUjnuF1P_--510iylQ1CQVpDoQ2o79v045_rY-c0mLLQtJvCP2W2Xt11mscMyQgGux0NI5USmBeRDiORIx5BnIKDQSopfCJrxBVdKjGJcSUkINYgTjeiOlcShCtwzYmCZ2SeK4YiFP8tIolGvaWBJqsVGNG_Gwg632JyFTgdDLmhsysKABxaLcTBwcPSGhZx8ZWORfk1u0JVWY_T0EZ0w3UMPepqjxbLR43-bNnk1E2IlZTVOzXqS6djNjoOdtNcwkPZWJja6DrtEeCnmD_QYYn7qqi92bduzwHZsevgW8Dbv7uHKL_h-x-_4B_4J9i4MOYh1fi2PRRELpXCzhcyDDr5t41vHwgb-IQQp2f9mCvif3MwIwBJH32InuMqz2D5Z45QpRTYRarfV0liyrZHCulLzPbZYLKySpgaMa7vRYm9WiVxS55Uufa9Bne_xkrqKOYdzXoFUJ2FEo4AoUVhJ6RzGWSQV6FgC6tAQxTIEKQYxZHIKkuZCP0mxTPU0GUgL3K6FRmGgZJSgGYFQzDGq7xS3RtHD9g_a-UkUpUQ6wdEp4eg8EI5GKa1rzX142LxZy05Vy946IKZqkOnAEB2Uge3Yx757dLCsl7pH9YIWzmkNVt-w2uU1qJ9L6Ngd9O-cmB8zEbKBSAe7vN2FfYihBaY8CYsLzKiKu5wzxbdOZ8_s9dkpqu9RPkbBp9KVaZqMiqQotyNCx_rLWE5JVoB2yyQpEiQv0eTVdEyIs7K810J5Bwd7t6is2FvN4amx3iba3oxotxKt7TB9IfuAxxig-Jbbo3hGpDsvgPSVI2FjubODYEO9O88k5OZSAkkGfamnUmZ3aRyFBRqvloUFXcfq_gelq0_EzbXOsb1XrXtBWldfYx6hdtvh-lhO8NR_VbjHUe1suKsJ4a1R_awPNvcF0L7y3aJLt-Z7t40GrtdpRy5dztFi_RXZuPiOckUm6K-lkqtYr3xhNhw1J6ZyaOa9pXmHpvDORBYLjYHQ-GA5rnK69Ue4_D0NKRElY0woIORNZWX0WPtkcm4nuypoj0m3Pv3uT7h2tv2UnSenbD88ZWcLKV8uFn8A)

#### Narrow the Window

In our example, the engagement window makes up most of what the data graph costs you. Its 30 days of events are 150 million of the graph's 166 million rows.

With 7 days, the graph shrinks to 51 million rows. Its daily refresh goes from 6,640 credits to 2,040.

Keep the history that a message or an agent reads, not the history you might want one day. The same goes for the [lookback](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#shorten-the-lookback) of a segment.

#### Keep Real-Time Graphs Small

On a real-time graph, put only the objects that a sub-second use case reads - and check their event volume first.

If minutes are fast enough for your page views, stream them without the graph. For the same events, the Streaming Pipeline is 71 times cheaper.

---

## Data 360 Segmentation and Activation Costs

**Every segment publish bills each profile it evaluates and every engagement row inside its lookback window. With 90 days of events, a segment on 16 million profiles reads 466 million rows.**

### Segment Publishes

The [lookback window](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm\&type=5) decides how many engagement records you pay for on top of the profiles, at 50 credits per million rows. In our example, a segment with a 30-day lookback reads 166 million rows and costs you 8,300 credits. With 90 days, it reads 466 million and costs 23,300.

And that's a single publish.

![What one segment publish reads in the example org with three lookback windows, longest first, with one square for every 5 million rows. Each publish reads all 16 million profiles. With a 90-day lookback it also reads all 90 days of events: 466 million rows, 23,300 credits a publish. With a 30-day lookback it reads the last 30 days: 166 million rows, 8,300 credits. With a 7-day lookback it reads the last 7 days: 51 million rows, 2,550 credits. The older days are not read.](https://mateuszdabrowski.pl/img/article/article-image-d360-segment-lookback-light.webp)

Diagram: what one publish reads with a 90-day, a 30-day and a 7-day lookback. One square is 5 million rows. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Z1RbxvXEYX_Csu-JAW92Htn751dPRRokrovLQK0AdKiCAzKoi3BbCRQdByn8H_vXVHcGcalqT2krJM8RCvZ9Jyz5O6Ov4fP_53-ND0Ls-m8fJmGSupKprPpHzcJ5xPJ9dnk3eV8PZlPbhd3n7nJzdvz5dXt5WS1mF_czibn7yfL6-s35_OXb8or-xLz1cvLq3U5u29Xi_Kj-5P7t_4d2Db7S5_h6-nZvzdJlucvlovXL-r7P-DiVfXXxevFjxfl-5v-d_48PWvq2fT99Cw2JfQv_de6_GDe_-Ltu_n65WV_9Kq89vfhG5Wvu_LKv-98932pWV667H_fd-VX0uQ_V8tleZcmq-t3pUbfZlLe98l5-fHiYvrhw4fZTrjwiXASHpruef5KUtqmG777dbrykb9LtBuj256g7af-o9OT-wC3_c_elRRJKpHZtEyPXao0b8LV_Vvy49v58h9Xv5R3ZL16W96QP5f3YjPixfqm_Lmbw5vaDoMdRjtclXvW8N16MRwu7JULe-XCXrkQO2zsMNlhtkO1w9YOOzfCj3PzghsY3MTgRgY3M7ihwU0Nbmxwc6ObG31PNze6udHNjW5udHOjmxvd3Ojmipsrbq74E-zmipsrbq64ueLmipsrbm7j5jZubuPmNv6ddXMbN7dxcxs3t3FzGzc3ubnJzU1ubnJzk_9IubnJzU1ubnJzk5ub3dzs5mY3N7u52c3N_rPs5mY3N7u52c1VN1fdXHVz1c1VN1fdXPUXkZurbq66ua2b27q5rZvburmtm9u6ua2b2_qr181tbe76ej1fDt-dz2-vbqc_3N9Av9reO1evz-dfhJBnkxBD_z-dTeqqTl9u76baaKfP7--m5Ta4Xl2_WXwzv72cr1ZlRTmb5kkftyq_GmfloHzx99yufnYx33mY_dzfyTc3dp1Nn5cX5Nn0D_0fVPfnqQ_103z1xbNn6_KMf3azKg_i1fsvf33P3txQP1pfZtPfubv69j6eN_NKTX8jr1O5kbv_ms1NPd4_berhaTOU-dNyOQl5eMaV1e1Vv1-WSf_sg6zL2leO_9XvPlcXF8v-xt33azb9mlH9btxjyW1bny7YRFewf3xe9l8-KnT37pd3bPOGxdlDnvHf9q-5XC1e3e84w0n5OHkYkVy16hJT-DgifBeqjin7_d7w0PihXAFt_j8F4tPkv9t0Rl7SGo-7pO_-FnU7uX41WV8uJsv57XrS1WXTf_84V_UCuaq7luDDtQCvao7w2FXNkV3AS5ojfTMmfeiqNjClT2PSi5S_DjKlz2PSN1op1bnXMelzqLIypW_HpNdU5ciUvhuTvu2qRHXuw5inbKylSlQnP4x51MagVdNSxR_zsI0Sqkao4o953sambJxcZ3_MAzem7g5mEsVP4xfkGMrGlijSZ2hJJiqgyKJMlL_FlmWiBh22MPM0iDW2NBM1CNjiTNQgYsszUQPBFmiiBg22RBM1SNgeTdQgY6s0UQPFtmmiBi22UBM16LCdmqeBANw5xlR1FOEx9MyTH6LPPPFBAM1TAGTQPAVADM1TACTRPAVAGM1TAOTRPAVAJE1ToAGhNE8BEEvzFADBNE8BEE3zFADhNE8BBE9L2SgyRXoQT_MUwPA0T34UT_M0QPE0TYOE4mmeBiie5mmA4mmeBiie5mmA4mmeBiie5mmA4mmeBiie5mmA4mmeBiiepmmQETydpCwXFOlBPs1TAAPUPPlRQs3TAEXUPA1QRs3TAIXUPA1QSs3TAMXUPA1QTk3TQFFQzdMAJdU8DVBUzdMAZdU8DVBYzdMAodVZN1KLp08P0mqeAhit5smP0mqeBiitpmnQorSapwFKq3kaoLSapwFKq3kaoLSapwFKq3kaoLSapwFKq3kaoLSapwFKq1kabL1K40wlsSx4eqR_KMpM6nrycrW4uFrfTuZba-AhVQkkWNoIo8bWlJCOrtnkvOMR3Ej7Tq5jkf3iPyk3r_uP3dHyPzH5n5j8T0z-Jyb_kx35n5j8T0z-Jyb_E5P_icn_xOR_YvI_MfmfmPxPTP4nJv8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_8TJ_-THfmfPJn8Tx5F_icH5X_iH0zShMFx8JsRAMphAeDekk_vopPDEsDd9ClVsWVKH8ekz10Vqc79YQ_gboFWqtCReADloAdw7wf_EVyA8lguQDnsAtzb8yhTy6dd2Q9_kxboBc6RHr3AOdILeHVzpG_GpO-0Cg1T-jQifRNCVVOd-zwmfUxVTXXudUx6oTrx7ZjoKZ7Gn3qy9N2Y9DlXVKc-jHnQNm1dtVTnPox50jZdcxqF6unij3nUpro9jUP1dPHHPGtTjKeRqJ4u_piHbZJcZa6zn7Ad-WjzyukaZGxPJmqg2K5M1KDF9mWiBh22M_M0iDW2NxM1CNjuTNQgAvszUXzBdmiiBg20RxMVSNgqTdQgY9s0UQPFFmqiBi22UxM16LC1mqeBgPT5WBXL6QqAAJqnAMigeQqAGJqnAEiieQqAMJqnAMijeQogSJonPUileQpgYJomfwOiaZ4CIJzmKQDiaZ4CIKDmKQAiap4CKKQ-1r9yugYopOZpgEJqngYopOZpgEJqmgYJhdQ8DVBIzdMAgtQ88VFIzdMAhNQ8BVBIzdMAhdQ8DVBIzdMAhdQ8DVBITdMgo5CaQsEiD3AD7t2seRqgmJqnAcqpeRqgoJqnAUqqeRqgqJqnAcSqeeKjsJqnAUiraQooiqt5GqC8mqcBCqx5GqDEmqcBiqx5GqDMmsLCIg_QA-7drHkaoMyapwHKrHkaoMyapkGLMmueBiiz5mkAMWue-Ciz5mkAMmueAiiz5mmAMmueBiiz5mmAMmueBiizZmlw2A64d7U-gSGw_VyCQHmIIHBf01NIAsPnkQTqXkdgKrewe9Hv0Y5AHRSBOhgCdRAE6uAHVK8H1MEOqIMcUAc3oA5qQB3MgDqIAXXwAuqgBdTBCqiDFFAHJ6CaElDNCKgmBFTzAarpANVsgGoyQDUXoJoKUM0EqCYCVPMAqmkA1SyAahJANQegmgJQzQCoJgBU8_-p6f_U7H9q8j8195-a-k_N_Kcm_lPz_qlp_9Ssf2rSPzXnn5ryT834pyb8U_P9qen-1Gx_arI_NdefmupPzfSnJvpT8_ypaf7ULH9qkj81x5-a4k_N8Kcm-FPz-6np_dTsfmpyPzW3n5raT83spyb2U_P6qWn91Kx-alI_NaefmtJPzeinJvRT8_mp6fzUbH5qMj81l5-ayk_N5Kcm8lPz-Klp_NQsfmoSPzWHn3qFnz6VwU8fQ-Cnh_x96r2yod3eZn87-j49aO_bV_HpBXJ60N23k13iVhbPkT2OyN7krSaeI_thb99O_FxXSUi0fXrI2rfvA_8I0j59JGefHlT27Sv59DIVPSjs23dVU2QHr2qK7IJd0hTZmxHZtdn-gw8c2dOI7G27_aceOLLnh2fXOm7_kQeO7Doie8iVNETZ2xHZpa5iR5S9G5G9aarIdN7DiAerppZIaKqHBX074TVWITGFH_Fo1TZXgSn7iEdrW_d_L2YKP-LZ2gaqizVBWzCH-0QPK_n2bMI8-RXahnnyt9BGzJO_g7ZimvyxhjZjnvwB2o558kdoQ-bJL9CWzJO_gTZlnvwJWpZ58mdoX-bJr8jKzBO_hbZmnvzd-MWZJrxgBJnCdaKHpXv7VmeW-BhHpomPoWSa-BhNpomPAWWa-BhTpomPYWWa-BhZpomPwWWW-A2Gl2niY4CZJj6EmGnSY5CZJj6AmWmyg6CZwl-ih7V6-7ZlmvwgaKbJD4JmmvwgaGbJn0DQTJMfBM00-UHQTJMfBM00-UHQTJMfBM00-UHQTJMfA8008UHQTJMfAc0s4TMImo81lJwsP0iaafKDqJkmP8iaafKDsJkmP0ibafKDuJkmP8ibafKDwJkmP0icWfIriJxp8oPMmSY_Bp1p4oPUmSY_gp1pwoPc-VgHycnyg9yZJj_InWnyg9yZJj_InVnytyB3pskPcmea_CB3pskPcmcKB5UetuHt251p8oPcmSY_yJ1p8mPcmSY-yJ1p8iPcmST8Yf3dvuX5BPa7OEvps9jv9AHyuz09T-G-S-Hx1Hc_fPjwPw)

A standard segment publishes every 12 or 24 hours (or on a weekly or monthly schedule), and you pay for the whole window again each time. Ten of those segments published daily cost you 83,000 credits a day with the short window and 233,000 with the long one.

A [rapid segment](https://help.salesforce.com/s/articleView?id=data.c360_a_rapid_segment_publish.htm\&type=5) publishes every 1 or 4 hours and reads [the last 7 days of events at most](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm\&type=5). Even Salesforce's own answers disagree on whether each run bills that whole window or only what changed. If it's the whole window, a rapid segment in our example costs you 61,200 credits a day on the 1-hour interval. So measure one before you schedule it.

If the segment sits in a data space, you still pay for [every record of its source object](https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_aware_features.htm\&type=5), not only for the records that data space shows.

> **Note: You Should Know**
>
> This may change. Salesforce is working on billing that takes the data space filter into account, and a segment or an activation would then count only its own data space's records. Until that ships, size both on the whole source object.

On top of the publish, a segment [runs queries](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm\&type=5), and you pay for:

- The member count in the editor.
- Each preview.
- The audience lookup of a broadcast flow on a dynamic segment.

If you have the Profiles add-on, the publish is free within the segment limit, but you still pay for those queries.

### Segment Monitoring

Salesforce doesn't show us what a segment costs in the Segments list, but the API gets you close. `/ssot/segments` returns every segment with its `publishInterval`, `lookbackPeriod` and `lastSegmentMemberCount`. Sort them by interval and lookback, and the expensive ones are at the top.

For the actual credits per segment, query the [Digital Wallet objects](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#data-360-credit-monitoring). It's about the only query Salesforce lets you run for free (at least in Query Editor and Data Explorer).

### Segment Optimisations

#### Shorten the Lookback

Set the lookback to what the rule needs, not to the default. If your rule asks who opened an email in the last 30 days, it needs 30 days.

In our example, each day you cut from the window saves you 5 million rows on every publish of every segment. That's 250 credits per publish, and 2,500 a day across the ten segments.

#### Publish When Something Reads It

Don't schedule a segment while you are still building it. Once it's ready, publish it as often as its activation or flow needs.

And set an end date on campaign segments, or they will keep publishing after the campaign ends. One forgotten segment with a 90-day lookback costs the example org 23,300 credits a day. That's about 700,000 a month for an audience nobody sends to.

#### Nest Shared Filters

If ten segments start from the same base (active customers with consent, for example), build that base once and nest it in the others in membership mode. They will reuse the last publish of the base segment and won't evaluate its filters again.

#### Count Less While You Build

Every count and every preview in the editor is a query you pay for. Compose the rule first and count when it is done, not after each filter.

You can also switch the automatic count off. Turn off [Automatic Segment Population Count](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm\&type=5) in Feature Manager, and a count runs only when you click Recount. You can still save and publish a segment without one.

### Activations

With a batch activation, you pay 60 credits per million records it processes, a bit more than the 50 of a segment publish.

Let's say you send a win-back audience of a million lapsed customers to an ad platform every day.

Which records count as processed there? Every record of the profile object behind the audience, not only the million you activate. So that audience costs you 960 credits a day, not 60. It's still far below the 8,300 credits of its segment with the 30-day lookback.

In a data space, an activation gets no discount either. The data space filter isn't applied when its records are counted.

Choose the [incremental refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_publish_types.htm\&type=5) if the target supports it. It publishes only the records added, updated or deleted since the last run. A full refresh publishes all of them every time.

With the Profiles add-on, batch activation is free up to a [soft cap](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#data-360-profiles-billing-and-limits) of 20% of your data lake object records a month.

### Data Actions

With a data action, you pay for [every record created or updated](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5) in its object, at the streaming rate of 3,500 credits per million. If the action uses a data graph, you pay twice that.

Let's say you want a flow to react to every purchase (a thank-you message, a loyalty update). A data action on the web and app events of the example sends those events to the flow.

Without a condition, it counts all 5 million events of a day. That's 17,500 credits, or 35,000 with a data graph.

To [keep that count down](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_actions.htm\&type=5), filter in the data action and leave out the related objects you don't need. If 50,000 of those events are purchases, a condition on the event type brings the day down to 175 credits.

And delete the data actions nothing listens to.

---

## Data 360 Query Costs

**Queries have the lowest rate on Flex, 3 credits per million rows. But you pay for the rows Data 360 had to read, not for the rows it gave back - and that can be the whole object.**

### Rows Processed, Not Rows Returned

What a query reads depends on your filter and on the category of the object. Profile and Other objects are [stored by primary key](https://help.salesforce.com/s/articleView?id=data.c360_a_query_secondary_indexes.htm\&type=5), and engagement objects by event date.

Filter on the field the object is stored by, and the query opens just a slice of it. Filter on any other field, and it opens everything (unless you add a [secondary index](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#add-a-secondary-index) for that field).

![How much of an object a query reads, with each object drawn as a row of boxes. On a profile object stored by primary key, a filter on the primary key reads 1 slice of 16, and a filter on any other field reads every slice. With a secondary index on that field, the query reads 1 slice of the index, which is a separate object, plus the new rows the index does not hold yet. On an engagement object stored by event date, a filter on the last 7 days reads those 7 days, and a query with no date filter reads every day. With a secondary index on a user ID, a query with no date filter reads 1 slice of that index plus the new rows.](https://mateuszdabrowski.pl/img/article/article-image-d360-query-reads-light.webp)

Diagram: how much of an object a query reads. One box is a sixteenth of the profile object or of an index, or one day of the engagement object. New rows are those added since the last refresh of the index. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Vtdb9s2FP0rnPaSDoohivr0w4CuaYYB6za0BbZhKAIlpj8Q1w4kJ6475L-PlEiJipNWvPHqy5fwUop4z9EleXVI-l_vzhtT3ytE4dERC0bM870fG4QFYUkwJvP1lny8vZqT9ZQUK7Ku3xwpiOhB5Y6UvJhU4hkJvyiv5ouNuHtbcnFJvdY38t1rTj9L76-88T8NhiWfXQTq6cl09Cuf8dVE1G_kv33yxlHgeztvHEYC62dZBuJCIW9W22JzNZfWVDz7PT1L2atcPPm2V_tTsBOPLuX_vRd33gq0gsSEXC6WSz7x7u_v_Q4J_QKSkA6EcleUJ6enK0H69HL2QiNKozRPzx9B9O56cXOzhyT8AhIWPgvJyyA5D5hCMop9r9qU62t-VlTzoizFWB57EWHeIxjJYkU2cy6KCf9ETgpS8ZuiFD1Z9YkXBgkxWUzFjKZo6GG6F9hEcqjkta03zoLM9wT6MM8aZoHsQ6vbYvlu8Vl0oU15K3rQa9F5vM3FNd-J5sTfuv_IkqoyVCVTZaTKWJWJKlNVZqrMdTttg7pFqpukuk2qG6Wy1c3FdMGXMkZ1WSNqLNpaYWux1opaK26tpLXS1spaK-9aNpx0XmjnhnZ-aOdI4a1DyCViZdWYtU0NOzRsZtiRYceGnRh2atiZYeemr55j0zM1XVPTNzWd9xldrPjWuClrH9Tg-EmPi3J2WZxQmviEhlT-SX0SjIL48cH62ABJiEQwEndDXxiiMIfLH03fV6PCJyKtl2L0XO7ITSkmazFpNp1XzipRM5RT3zsXzSS-94NsPqiD2w7hjcghp-pZc5DpUbCXG33vu94Y1KMuadwJ7sawS-T0IYddqOaToJ1PWkrni-WGl2TdTAAGjTGhpFourrjMDvJeQ1r4_EuC2ojvC2H_LZPsYjKpwUiiUUM0GkhUD_P9nP41ppE5wbC0JsqCPaJ13xDxjOpwRr7FTP67fHRe8qlKqe07e4CfWuGnQY6NQGhHIEYXAWZHIEcXgciKQBihi0BsRyA7QAS-8mU4FHlihZwxdK8-tSOQouv8mRWBKEQXgdyOQIIuAtQuBccUXw62S8JxjC8Gdlk4CfDFgFl-yOGLgV0eTnJ8MbBLxClDFYNOblsLnxwufIrVjqyFwilJ7X1M-J1c__r_xU-3pmAtf8LwuF9O3SKIvfLBgR0menBgh-kdHNhhUgcHdpjKwYEdpnNwYIdJHBzYYeoGB3aYsEGSm2CaBgl4mJxBAh6mZJCAh4kYJOBh-gUJeJh0OTZ4c8vNVrWEqa1qeS-0SFV85I1UIdvFZk7kdu3VWp5s2DU7uHtbN_XVA4sXc3vRWr6w4OB6c_ju95Comhum9grHGXowEeQMPZhOcoYeTEo5Qw-mtp5F7wD5wDwuYa-3nAkOTJI5Qw-m2pyhBxN27mRtmPZzhx9MHrrDD6Yg3eEHE5nu8IPpUHf4waQqen4PD1sO1rNpSB8RtHSAoL1Z3lZEeCPlelspidqcij6UQO1RGRKtLELxIcnljyuqr52zZjn4oPWW82vRoCxqFV8bVBuhNpg2Im3E2ki0kWoj00beNtg13bZN28Zp2zptm6dt-7T-iL4QnV7-qsL3GqMGq0zamWFnss6MOjPuzKQz087MOjM3XJjuDH_UcEgNj9RwSQ2figy_69aLWrum1NVorxb2aqxXi3q1uFdLerW0V8t6tbzv_QGYPhrah0P7eGgfkDrC3V1oBmO__s2Pcb9ezYoZl7-zeuQkdz3siOpwBzjIrUbZE1NpO8gfLJBF0fMOci-LakNSQWNXjcWFdcVV7cCrgO3k8dT8-iTBFMWJk3bOG4xfr_FhIhBaEYjxRYBZEcjxRSCyIaBX4jARiK0IZPgikNgQ0MttmAikVgRSfBHIbAjoJTNMBHIrAgm-CFCrTKyXvZ7F4ABCpxMHw6HHOSLoVulXL1bhgM7sPt0wvXWrlKuXmHBAt0q2evUIB3SrNKuXUo4N3VhCsNRhcWirw35b1-KRTGs9pg-TC-l1YOVlrIXYaq84Pm44jLUba9mFBDtIcSHBDhJbSLCDdBYS7CCJhQQ7SF0hwQ4SVkiwgzQVEuwgOYUlN4GUFBbwIC2FBTxITWEBD9JTWMCDFBUW8CBNhQU8SFUdG3x_L9NSWCWBrbB6SW4rXpJfzp449e6T1QPp9Q1Owfd3cG2FWMKQHwjpb0lbizWH-IEEnUP8QKLPIX4gYegQP5B4fBa_gxxhGnIa_kn96FB4QBrTIX4gHeoQP5BWdSl9g_SsSwRBmtclgiBd7BJBkHZ2iSBIX7tEEKTB0RPcP786VOvqY_F9sXvcY_FPcBm-7HC0j8oP9_f_AQ)

A query on an indexed field reads about as little as one on the primary key, but the two are not the same thing. The primary key is how the object itself is stored, so it costs you nothing extra. An index is a separate object that you pay to build and refresh.

The build reads the whole object as a batch transform. For the 16 million profiles of our example, that's 640 credits. A lookup through the index then costs you 3 credits and not 48, so the build is paid back after about 15 lookups.

Every query on it also reads the rows added since the last refresh.

You can index a field of an engagement object too (a user ID, for example). The date needs no index, because the object is already stored by it.

In our example org, one query costs anything from 3 to 1,350 credits.

| The Query                                                       | Rows Read                       | In the Example | Credits |
| --------------------------------------------------------------- | ------------------------------- | -------------- | ------- |
| A profile object by its primary key                             | About a sixteenth of the object | 1 million      | 3       |
| A profile object by any other field                             | The whole object                | 16 million     | 48      |
| A profile object by an indexed field                            | About a sixteenth of the object | 1 million      | 3       |
| An engagement object, limited to 7 days                         | Every row of those days         | 35 million     | 105     |
| An engagement object with no date filter                        | The whole object                | 450 million    | 1,350   |
| An engagement object by an indexed user ID, with no date filter | About a sixteenth of the object | 28 million     | 84      |

*One query on the example org, at 3 Flex Credits per million rows. The two index rows leave out what was added since the last refresh of the index.*

Doesn't sound like much? Nobody runs just one query - a flow runs it per customer, an integration per API call, a dashboard per view.

Let's say an Agentforce agent looks up the customer at the start of every conversation, 10,000 times a day. It searches by loyalty number, which is a field of the profile object but not its key, so each lookup reads the whole object. That's 480,000 credits a day at the Base rate. Have it search by the primary key instead, and the same 10,000 lookups cost you 30,000.

A data space doesn't help here either - you pay for [the rows read in the source object](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm\&type=5), not only for the rows that data space shows.

> **Note: You Should Know**
>
> None of these read sizes is in the documentation. I measured them:
>
> - A lookup by a primary key that isn't in the object returned no rows. On a profile object of about 3 million rows, it still read 187,000. A miss can bill like a hit. In another test, only a key that sorts after every real key read nothing.
> - A lookup by first name on the same object read all 3 million. A lookup by identification number on about 6 million Party Identification rows read all of them too.
> - On an engagement object of about 51,000 rows, a lookup by message ID read nearly all of it. Limited to one day, it read that day's 5,700 rows.
> - `LIMIT` limits the result, not the read. `LIMIT 1` with no filter on an object of 1.66 million rows read 990,000 of them.
> - An object fed by several sources is read source by source. A key lookup reads about a sixteenth of each source that could hold the key.
>
> Budget for the sixteenth and treat anything lower as a gain. Salesforce can change it without notice.

### Query Monitoring

How do you see what a query really read? Ask the right API. The `query-sql` endpoint returns `rowsProcessed` next to the row count:

```json title="No rows came back, but 187,000 of them bill"
// POST /services/data/v66.0/ssot/query-sql
{
    "sql": "SELECT ssot__Id__c FROM UnifiedIndividual__dlm WHERE ssot__Id__c = '<id>'"
}

// Response (abridged, count rounded)
{
    "status": {
        "rowCount": 0,
        "rowsProcessed": 187000
    }
}
```

You need API version 66.0 or later to get that field.

The older query endpoints return only the row count. A query billed for a million rows looks there like a query that read one row or none.

Salesforce gives us no estimate before a query runs, and you pay for every measurement too.

> **Note: You Should Know**
>
> A test can show you less than production will read, if you use one of these:
>
> - **A small object.** On a few hundred rows, a key lookup can read a single row and not a sixteenth. Test on an object of production size.
> - **Today's events.** Engagement rows from today are read per match, and older days are read whole.
> - **A made-up key.** A key that sorts after every real key reads nothing, so a miss looks free. A missing key that sorts between real ones reads a sixteenth of the object, like a hit. Test with keys that exist.

If several integrations query the same org, just give each one its own `workloadName`. You will be able to tell their queries apart later.

### Query Optimisations

#### Filter on the Primary Key

If a lookup can use the primary key, it should use nothing else. In our example, the same lookup costs you 3 credits by the key and 48 by any other field.

Check the mapping to see which field that is, and design it with the lookup in mind. The key of an object should be the value your events and integrations carry.

#### Put a Date on Every Engagement Query

Without a date range, a query on an engagement object reads its whole history. Limit it to one day, and it reads one day. In our example, that's 1,350 credits against 15.

Add the narrowest range the question allows, even if another filter would find the row without it.

#### Ask Once

A thousand lookups by a single key read the object 62 times over (a thousand sixteenths). In our example, they cost you 3,000 credits.

Put the thousand keys in the `IN` list of one query, and by the same arithmetic it should read each slice once. That's the whole object at most, or 48 credits.

If your integration loops over records, batch the loop.

#### Add a Secondary Index

Can't filter on the primary key? A [secondary index](https://help.salesforce.com/s/articleView?id=data.c360_a_query_secondary_indexes.htm\&type=5) on the field you do filter on turns a full read into a small slice again. In our example, an index on the user ID of the events takes a lookup with no date filter from 450 million rows to about 28 million, or from 1,350 credits to 84. In my tests, such an index cut a lookup from 1.66 million rows to 80,000.

An index has its limits:

- It works on DLOs and materialised DMOs only, and not on zero-copy objects.
- A DMO fed by several sources needs an index on each. In my tests with one of two sources indexed, lookups still read the other one whole.
- It matches the field as stored. The index holds the stored values, so a filter on a computed value can't use it. `WHERE TRIM(user_id) = 'A1'` skips the index, and `WHERE user_id = 'A1'` uses it. Clean the value before you pass it in, not in the query.
- It is not free. The build and every [refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_secondary_index_refresh.htm\&type=5) bill as a batch transform, the index is stored as an object of its own, and rows added since the last refresh are read without it. Salesforce [recommends](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_secondary_index.htm\&type=5) at least 10,000 queries a day on the object to make up for that. That is far more than the rates suggest. By them, the build is [paid back](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#rows-processed-not-rows-returned) after about 15 lookups.
- A refresh costs far less than the build. In my tests, it read only the rows added since the previous one, and mostly none when nothing was new. Once it read 606 rows with no new data, because Data 360 rewrites files in the background and counts the rewritten rows as new.
- It can lose to a date filter. A lookup over one light day read 27,000 rows without the index and 80,000 with it, because the engine took the index over the date. In SQL, you can wrap the field in a function for such a query, so it skips the index and uses the date.

#### Look Up a Smaller Object

If a flow or an integration needs just one flag per customer, keep that flag in an object of its own (one source, one key, nothing else). The main profile object collects the rows of every source, and a lookup there can read a sixteenth of each.

And think twice before you put a zero-copy source into an object a flow looks up per event. It can't be indexed. In my tests, a lookup by a field other than the key either read most of the source or (on a live source) made the warehouse scan it, on every lookup.

### Queries Nobody Wrote

Some queries run without anyone typing them, and those are harder to spot.

| Where                                                                                                                          | What Runs a Query                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A record page with a Related List Enrichment                                                                                   | Every page load                                                                                                                                                |
| A [Copy Field Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations_cost.htm\&type=5) | Its first sync, and later syncs above 250,000 events (smaller ones bill as data actions)                                                                       |
| A [Data 360 report](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_usage_billing.htm\&type=5) | Every run, and every column or filter change while Update Preview Automatically is on                                                                          |
| Query Editor and Data Explorer                                                                                                 | Every query on your own objects                                                                                                                                |
| A Tableau Next dashboard                                                                                                       | Every load, unless the viewer has an [unmetered licence](https://help.salesforce.com/s/articleView?id=analytics.tua_about_unmetered_usage.htm\&type=5) on Flex |
| The segment editor                                                                                                             | Every count and preview                                                                                                                                        |
| An Agentforce action or prompt that reads Data 360                                                                             | Every call                                                                                                                                                     |
| A flow or a send in Marketing Cloud Next (MCN)                                                                                 | [Lookups, personalisation reads and re-entry checks](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/#sends-flows-and-reports)           |

A related list on the Contact page looks like configuration, but it bills like a lookup that every user runs on every page view.

Review it after each page layout change.

[Value Suggestions](https://help.salesforce.com/s/articleView?id=data.c360_a_suggested_values_in_segments.htm\&type=5) in the segment builder are easy to miss as well. On Data Services, each field with Value Suggestions on a zero-copy object bills at the federation rate (70 credits per million rows) every 24 hours. And each time, Data 360 [processes every record](https://help.salesforce.com/s/articleView?id=003283029\&type=1) of that object. With 10 million rows, a single field costs you 700 credits a day.

On both Flex and Data Services, turn on Value Suggestions only for the fields your segments filter on (even if Flex doesn't charge for federation).

---

## Data 360 Credit Monitoring

**Digital Wallet shows how many credits each usage type burned. To find the segment, insight or ruleset behind them, open its reports by tag or query the data lake objects it keeps in Data 360.**

Start with the [Consumption Insights page](https://help.salesforce.com/s/articleView?id=xcloud.wallet_nav_usage_insights.htm\&type=5) when the usage on a Digital Wallet card jumps. It shows the usage per day and usage type.

To find the resource behind the jump, open View Consumption Insights by Tags on the Digital Wallet home page, or query the data yourself.

| Object                               | What It Holds                                                                                                                 |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `TenantHourlyEntitlementConsumption` | Credits per usage type per hour                                                                                               |
| `TenantEnrichedUsageEvent`           | Every usage event with its tags and, for most usage types, the resource behind it (the segment, the insight, the data stream) |
| `TenantUsageTypeMultiplier`          | The multipliers that turn usage into credits                                                                                  |

*The [Digital Wallet objects](https://help.salesforce.com/s/articleView?id=xcloud.wallet_view_dlos.htm\&type=5) worth knowing.*

You can read them for free in Query Editor or Data Explorer (queries on your own objects bill there as usual). The free read stops there. A join with your own objects, a transform over them or a JDBC connection can bill.

Tag your resources on day one, because tags are not backfilled.

Let's start with the trend, to find the day and the usage type of a jump:

```sql title="When did it jump, and on which line?"
SELECT
      CAST("usagehourbucket__c" AS DATE) AS "day"
    , "usagetypedevelopername__c" AS "usage_type"
    , SUM("unitsconsumed__c") AS "credits"
FROM "TenantHourlyEntitlementConsumption__dll"
WHERE
    "usagehourbucket__c" >= CAST('2026-11-01 00:00:00' AS TIMESTAMP)
    AND "rowdetail__c" = 'PROCESSED'
    AND "usagetypedevelopername__c" LIKE 'Data%'
    AND "usagetypedevelopername__c" NOT IN ('DataCloud_Storage', 'DataCloud_RealTimeProfiles')
GROUP BY
      CAST("usagehourbucket__c" AS DATE)
    , "usagetypedevelopername__c"
ORDER BY 1, 3 DESC
```

Once you know the day, go one level down. In `TenantEnrichedUsageEvent`, the resource type and name point at the segment, insight or ruleset behind the jump:

```sql title="And who did it?"
SELECT
      "usagetypedevelopername__c" AS "usage_type"
    , "resourcetype__c" AS "resource_type"
    , "resourceidorapiname__c" AS "resource"
    , SUM("unitsconsumed__c") AS "credits"
FROM "TenantEnrichedUsageEvent__dll"
WHERE
    "eventtime__c" >= CAST('2026-11-17 00:00:00' AS TIMESTAMP)
    AND "eventtime__c" < CAST('2026-11-18 00:00:00' AS TIMESTAMP)
    AND "usagetypedevelopername__c" LIKE 'Data%'
    AND "cardname__c" <> 'Data Storage Allocation'
    AND "usagetypedevelopername__c" <> 'DataCloud_RealTimeProfiles'
GROUP BY
      "usagetypedevelopername__c"
    , "resourcetype__c"
    , "resourceidorapiname__c"
ORDER BY 4 DESC
LIMIT 20
```

Don't drop the `WHERE` lines on usage type and card - they keep only Data 360 credits. The object holds every Digital Wallet card, and its units range from credits to [gigabytes of storage](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm\&type=5) and real-time visitors.

If you need more queries of this kind, Salesforce has a [Knowledge Article](https://help.salesforce.com/s/articleView?id=005388929\&type=1) with them.

Some usage has [no resource at all](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm\&type=5) - queries, the events of a real-time data graph (and its unique visitors on Data Services), zero-copy federation and storage. In the straightforward setup of the example, that includes the biggest item on the bill (1.25 million credits a day for real-time events).

For queries, the [`correlationidentifier__c`](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_correlation_identifier.htm\&type=5) field can tie a query to the request that started it (like an agent session, a report or an API call).

> **Note: You Should Know**
>
> A few things I learned the slow way:
>
> - The Digital Wallet objects have to be added to a data space before a query can see them. Until then, the query says the table doesn't exist.
> - Data Explorer shows these times in UTC, but Digital Wallet uses your org's time zone.
> - `TenantEnrichedUsageEvent` fills once a day. For today's usage, read `TenantBillingUsageEvent`.
> - A sandbox has no usage of its own to look at. Its usage shows on production's card, where you can filter by org.

Digital Wallet doesn't block or throttle anything when you reach 100% of your credits. The warning has to come from you, and [Credit Consumption Alerts](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/) shows how to set it up.

### Clean Up on Schedule

Nothing in Data 360 switches itself off - unless somebody set an end date, and who does that? ;)

A segment for last year's campaign will publish tonight as usual, and you will pay for it as usual. So clean it up on a schedule. Once a quarter is a good rhythm, and a migration is a good excuse for an extra round.

1. **Audit what is running.** Run the second query above without the `LIMIT`, and you get the resources that billed (except queries, real-time events and federation), the most expensive first. Widen its dates to at least a month, or you will miss the monthly schedules.
2. **Switch off and delete what no longer needs running.** Switching a resource off stops its credits, but its data counts toward your storage allowance until you delete it. Not sure if anybody needs it? Just switch it off, and wait for somebody to complain before you delete it.
3. **Verify the consumption change.** Run the same query a few days later, for the days after the switch-off. If a resource is still on the list, it is still running somewhere.

---

## Sum Up

1. Keep events off a real-time data graph unless a use case needs a sub-second profile [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#keep-real-time-graphs-small)
2. Send data in bulk, and stream only what must arrive within minutes [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#send-it-in-bulk)
3. Run an insight as often as something reads it, not more often [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#run-it-as-often-as-it-is-read)
4. Narrow the window of every segment and data graph - each day in it bills again on every run [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#shorten-the-lookback)
5. A daily incremental transform is a full one, because the first run of each day is always full [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#data-transforms)
6. One changed match rule reruns identity resolution over every profile - batch your changes [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#batch-your-changes)
7. Aggregate live zero-copy data in the warehouse, and refresh a cache incrementally [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#zero-copy-optimisations)
8. Filter profile objects on the primary key, and engagement objects on the date [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#query-optimisations)
9. Measure rows processed before you build a lookup that runs per customer [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#query-monitoring)
10. Check enrichments, reports and dashboards for queries nobody wrote [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#queries-nobody-wrote)
11. Query the Digital Wallet objects to find the resource behind a jump [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#data-360-credit-monitoring)
12. Once a quarter, audit what still runs, switch off what nobody needs and verify the drop [🔗](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption/#clean-up-on-schedule)
