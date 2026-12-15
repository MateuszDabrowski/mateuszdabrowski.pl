# Diagramforce - Free Salesforce Diagramming Tool for Architects

> Diagramforce is a free, open-source diagram editor for Salesforce architects. Draw architecture, data models, Data 360 mappings, Flows, processes, sequence diagrams, org charts and Gantt charts in your browser, with no account.

Source: https://mateuszdabrowski.pl/diagramforce/  
Author: Mateusz Dąbrowski  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

![Diagramforce logo](https://mateuszdabrowski.pl/img/apps/diagramforce-icon.webp)

Diagramming for Trailblazers

Diagramforce is a free, open-source diagram editor for Salesforce architects, consultants and engineers. It runs in your browser, with no account to create and nothing to install.

[Open Diagramforce](https://diagramforce.com)
[View on GitHub](https://github.com/MateuszDabrowski/diagramforce)

Free and open source.

For the web, in your browser.

Version 1.30 (9 Dec 2026).

![A Salesforce Flow open in Diagramforce: Loop, Get Records, Decision, Assignment and Wait elements joined by their outcomes, with the Flow shapes on the right](https://mateuszdabrowski.pl/img/apps/diagramforce/hero.webp)

Eight diagram types
Architecture, data models, Data 360 (formerly Data Cloud) mappings, Flows, processes, sequence diagrams, org charts and Gantt charts.

Import from your org
Load a Flow, your objects, your Agentforce agents, a SQL query, or your Data 360 mappings, transforms and calculated insights, and Diagramforce draws them as editable diagrams.

No server of mine
Your diagrams stay in your browser or in your own Google Drive.

## Why Diagramforce

A Salesforce diagram drawn by hand is out of date with the next release. General diagramming tools do not fix that - of the two closest ones, one imports nothing from a Salesforce org and the other only objects, on its Enterprise plan ([compared below](https://mateuszdabrowski.pl/diagramforce/#comparison)). So I built Diagramforce for my own projects (the diagrams in [my articles](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/) are drawn with it).

A good fit if you

- document Salesforce projects - the architecture, the data model, the Flows and the processes
- work with Data 360 or Marketing Cloud, and want to import your mappings, batch data transforms and calculated insights, see when a new record is usable, and start from ready Data Views
- build Agentforce agents, and want a map of each agent's topics, actions and the flows and Apex classes they call

Look elsewhere if you

- need several people editing one diagram at the same time
- draw mostly on a phone or a tablet (Diagramforce is built for a mouse or a trackpad)

## What's inside

### Diagram types

Each diagram type has its own shapes and Auto Layout. They all follow the Salesforce Lightning Design System, with 1,700+ SLDS icons for clouds, products and integrations. Pick a tile to start a blank diagram of that type.

[Architecture](https://diagramforce.com/#new=architecture)
Map system architecture, integrations, Agentforce agents, and infrastructure landscape.

[Data Model](https://diagramforce.com/#new=datamodel)
Define objects, fields, and relationships like Schema Builder, Data 360 models included.

[Data Mapping](https://diagramforce.com/#new=datamapping)
Map how fields flow from source to target, in Data 360, SQL or any other pipeline.

[Flow](https://diagramforce.com/#new=flow)
Document Salesforce Flows, Data 360 batch transforms and marketing journeys.

[Process](https://diagramforce.com/#new=process)
Design generic business processes and BPMN workflows.

[Sequence](https://diagramforce.com/#new=sequence)
Document request/response interactions between systems.

[Gantt Chart](https://diagramforce.com/#new=gantt)
Plan project timelines, tasks, milestones, and dependencies, or chart Data 360 latency.

[Org Chart](https://diagramforce.com/#new=org)
Document team hierarchy, roles, and responsibilities.

### Import a Salesforce Flow as an editable diagram

Load the Flow, by file or by paste, and Diagramforce draws it from the org's own metadata, laid out the way Flow Builder had it. Each card keeps the detail behind it, like the fields a Create or Update writes.

- Takes the Flow's `.flow-meta.xml` source file or its Tooling API response, and detects the format itself
- Draws your objects as a data model from one pasted query result, and your Data 360 data model objects from one REST response
- Draws a Data 360 batch data transform as on the transform canvas - inputs, filters, joins, aggregates and outputs, each card holding its settings
- Draws a Data 360 semantic model as a data model of its objects, logical views and joins, or traces each of its metrics to the object fields it reads
- Does the same for Data 360 mappings, a data graph, a context definition and the role hierarchy
- Maps your Agentforce agents - each agent's topics and actions, and the flows, Apex classes and prompt templates they call
- Draws a timeline in hours of when a new Data 360 record is usable, from the schedules of the data stream, identity resolution, calculated insights, segment and activation it passes through
- Converts the metadata in your browser - **everything stays on your machine**
- Takes anything else through an LLM (the [Claude plugin or the LLM Spec](https://mateuszdabrowski.pl/diagramforce/#claude-plugin) maps it to one of the diagram types)

The Flow at the top of this page comes from my [Data 360 Credit Consumption Alerts](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/credit-consumption-alerts/) article, where you can open it in Diagramforce yourself.

![A marketing journey imported from a Salesforce demo org into Diagramforce: three Send Email steps with waits between them, a Wait Until Event that ends in Forward to Bot or in a timeout, and a table of the Flow's facts beside it](https://mateuszdabrowski.pl/img/apps/diagramforce/import-flow-light.webp)

Diagram: a journey from a Salesforce demo org, converted from its metadata and rendered headless by the Claude plugin. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1VjbbuJGGH6VqdWLVoLIBw4JF5WMAxtYEkiATXZX0cixBxjF2HTGTkpXPFfv-2T9Z2x84BQjVZWai2CP_8M3_3nmh_KmtLSKYsOPol3ozQtVqSi_CSusGJgEmYzBdjyORixYBmJbqOsF70Ak8M7ix8R-t8LIW_CfhBpLaX2PlWHMQ4i1hM-dXQgp42RpJWj_ACBGs6KslZYKyLhYe1dauqZWlIXSqjdg8U94V1U1QZhwuwRcLmwPqjyx7iyIG3kEPgHyCCApQwh12G78XbgfzZm9WuQoYHszyMCUaEziDMsoND6_8dXkL1j3TDMlHkUvHuULxPeY1oSnVO2Iei5hk_UqD21A54vQB-sJgyQkKYtl-282l3bNOMzpZIgH5tfhdIIt8-6LOU7ph4zOqX-OomewfpzXkryl9CHAfbIWjgJh80RM3iBBnDotZerTGSVuz3fpG3Uj28PY9ZZAAYE3o_OIxWkASRPzon0Tor__ksEa-wMlXhCrPPEiSn0nwmhkR5xgrRhGjzY9FEW6DJmP40iwYwNf22sOUkhByzt8k-VLpLaBEprdiEs_bG1tz0LCULK8eS6i10uhr2t6efT1ffT6Lvr6MfT1w-jru-ilpqkfUg8_kJW3xp1bszfAxv52JFFc9fc31mxclt4YkpKQVISk0mSPJ7AUNi0f0NBxIsYrSDTjIDpUM_J0OUt0lkAFivkq8DlBHX8OpVaGMkQolEJGnIC5yGIE6rlYszkPHAovruhEgvDHT0QIgQDzbB5iZ2FDPGNGltSHBNykqZthK7pBQ4-EvOb9EMvTMJcVGjuB50E-QqaBhsh3Fjs1lviu3MYBV2h6OVfEZtBQFSVdwUp1osFWJykJjUA_Ft2vpdxaX5v9Wm1YG7XvLPOmbz0M6tNPd91-86Z3wEdObFHokZmNlmLkCkFXtXpNZnbkhTgxPH4M2Ctf2Q654DPXwc6SYyzxVasnFW8dwolwUEGbqtaT-tW__zR8SkkdjzqvE2Y7r2KKyOhDFmUdJVgR_yMaJ1guI586snDCyMUdRlfiuQjjyduWUU4fos9mryAgz2dBuPnEEzW8KIK0MxGP-m1OBF8EkeeazFnQN7KNnINoKZ9snZlRyPYP779HlEAYCoaM3nI6vv3iEbcsw3jthwtwsFOWcydLdMwjLiZC-4V6NFzjWeBEvHyGGJe1MzJEFxlS0Ie6iT5SAlI-M4x2b9wfd6f9dqdnWLXJ_WjauR8bnUfzUGb8e_H376XYiR3seulwbSzvpUZNPcNLBnhpAPqQJfVBeU_1kRKQ8l4ye91vT92n-1r95vHbdfvz9KbT7gzGd1__N146sYPMS3AEeocDEZ4EuB2ESa-tFf2T0EwCoMi5SJUOurwqN4olQtKGn_TdMECxVHIKjC07zZ29lLUhB2fIzHk8i-y5JC6Pux0_tXTWzsXAYRXG2ozn6DCSWRAs7ru7c2vHd3OW0pu1s2wluIvi9VPiY0doql47W7rnv6bQeXI4vhhQ_1WRTIZkSs-Y2UlvFTDBIn6qL0EYBsvC-bPEsJCXEAYrZZOHpJeGlM3zpSAdrdB7cCrKQMaSLQRMkn_b48Bmk_lf4DXOxKuXxXu0VpXEWz-Mt1Ya74lp_IMNHE3mktALc_vuBur_wQayxC6JeDvn74JtlAZ7Zt4cAH04H_YSrHkmpFJ5cxSO_hGcyzPhlEqLA3BKBsMevqvS-EpF_dFgO2kojMWd3BL6XNYMJmJwzrWCav1K3btnq6txK9ANPekFhlgJBW984VriTpAF76K5flfMUQ_JTlyRd4S4qWrJeUMLR86sZ3aw1rzUGrpqGNqVZijPle9KcmG1vYESS-PQDmUI9XzQSN1rBqdi9Mub9qv8LNR8IYwn_bjRlKs9mHvYGyXvKAZe-QA4nNF_Fr8XVsQY1BNxOSvSdCOlyVFxGbjyrgtk6areqKqNqtZQnp_BZHS-8MTVWpcyHj6AGbY3oMUvcGSOjyjgBw9yxCKeGESSQ8vmHw)

### Data 360 mapping diagrams, from source to Data Model Object

Where does this field come from, and what breaks if I change it? A Data Mapping diagram answers that, because it follows every field from its source through the Data Lake Object and the Data Model Object to the Activation.

- Every link carries its mapping type, from Standard and Formula to Calculated Insight, and can hold its expression
- Templates for the Salesforce CRM Contact mapping and the Marketing Cloud Next email, push and SMS mappings
- Works for any other pipeline too, like an ETL job or a set of SQL views

![A Data 360 mapping of the Salesforce CRM Contact from its top: the source object, the Contact_Home Data Lake Object and the Individual, Contact Point Email and Contact Point Phone Data Model Objects, joined field by field](https://mateuszdabrowski.pl/img/apps/diagramforce/mapping.webp)

### Field-level lineage, also for SQL queries and calculated insights

Hover over a field or select it, and Diagramforce highlights its path across the layers and dims the rest. That works on a SQL query or a Data 360 calculated insight too, because Diagramforce draws either one as a mapping. You get a card per table with the columns the query reads, each result column traced to the columns it comes from, and a Venn of the rows the joins return.

In the picture, Days to First Order is a measure of a calculated insight over three objects. Its path lights the created date of the Individual and of the Sales Order, and the Sales Order Product stays dimmed. The Venn shows what the two LEFT JOINs return - every Individual, alone, with an order, or with an order and its lines. An order line without its order is the one combination this query cannot return, so that part of the circle stays empty.

![A calculated insight drawn as a mapping: the Individual, Sales Order and Sales Order Product objects on the left, the Customer Value by Channel insight with its dimensions and measures in the middle, and a Venn of the two joins on the right, with the two LEFT JOINs and their conditions printed under it. The pointer is on Days to First Order, and its path lights the created date of the Individual and of the Sales Order while every other field is dimmed](https://mateuszdabrowski.pl/img/apps/diagramforce/lineage.webp)

### Table view with CSV and Markdown export

The Diagram and Table switch turns a Data Mapping, Data Model, Flow or Gantt chart into a table of the same content. You can filter and sort it.

- Exports to CSV, or copies as Markdown for your documentation
- On a Data Mapping, warns you when a source field and its target have types that do not match

![The Field Mapping table of the same diagram: one row per mapped field, with the data layer, object, field, data type and mapping type of its source and target](https://mateuszdabrowski.pl/img/apps/diagramforce/table.webp)

### Data model diagrams with Marketing Cloud Data Views

The Marketing Cloud Engagement [Data Views](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/) and the Marketing Cloud Next Data Model Objects come as shape packs, fields included - you do not rebuild `_Sent` or `_Job` by hand. Relationships use crow's foot notation, with primary and foreign keys marked.

- Draws your own objects from one pasted query result, with keys only, the top 25 fields or all of them on each card
- Does the same for Data 360 data model objects - pick the ones you want, and Add related brings in those linked to your pick
- Imports fields from a CSV file, and shows API names, field lengths or key fields only (View menu)
- Turns the model into a Data Mapping with the Map button

![A data model of five Marketing Cloud Engagement Data Views in three groups: \_Job under Send, \_Sent, \_Open and \_Click under Tracking, and \_Subscribers. Each tracking view joins \_Job on JobID and \_Subscribers on SubscriberID, drawn in crow's foot notation with primary and foreign keys marked](https://mateuszdabrowski.pl/img/apps/diagramforce/data-model-light.webp)

Diagram: the core email Data Views of Marketing Cloud Engagement, cut to the fields you query most. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.7Vhtb9s2EP4rGrcPGyZnlCw7jj8US5x0aGdvQJrsQ4egUCQmVqLIhiQ3SwP_993xTaQsy3GbFcViGJDF0_HhiXyeI0-P5CMZei4J4Y94e_7-nkdc8goak9GJc3IXJqmD0-X8lbD7Ah5hlIh-BxOaQltO3QTnV8X9G44wIsO_H601ckmBD-7JsEv7LpmS4X5vADF8IkPqkjk--4ffPsAV7Bjjp07Bshi6ngAcmV3edG5ml-QCAkb3I7xcgVt-fRn-6PWp63me23XpHg1-gk6n8Oj7Q9p_Tbv4sqlyVzaXnOF64wjL5dJ9bCBIFbTfozxo3--LoH1KwQLrPCQf3kJU8DSywH_hUwCjEnj85hgszLg3KOGqBXbJe1zZD_CSCb41cKHMFwxDQxi-Hn-Ed0xCmW3NNQ6WLdJUgTH0ytDLwgFFyzdkq6YNaIV0VICv89mdEZfRXA90BU5WVNiLh2GgqHapQmzG4UFpoHfRlMWYeCWQ2Vbik80aVoGeZWIEdQzZ-yPLLby6rR0zVt4WLpLu7GGuQ6ya62cMpVAKJ0WMi0o4_oArx-8HUjtKLS75WXi75Fet0WiWpuG8YLG2fFfJzZDCFsrtHvRr2i3zMLo1xVvgRuDy29mcZfI2ShNwaxb1ge96MKYH2Jaqe6P-4SiwVS1tQtVnODYm9acr2xv4q8p-J0IW0tYjbCltzNUbtD1OilID6UYdyaRDCk5NSEdhGU01VNVqw7pEryYwSAlFlCfQSSPWTK0vW2jfdvDf2cMKurC1yEF73nLPerLEUwffZ2WGM9rtimXoGQvPBqEFfsB5HvQNoUlmb6E0IY4n7zo0WOXmn0JDO26-bG5K0DfFeZbAsV5iGk3znLmCmBQL4dfEcXs3kTn7vyN509FqxHeHr8DyHZ0s0PPTsYQTd-ujW-TV2WucZLfGSdBoru8P9fGtdRLEXljJiZzKViztUJH0ey5dtG4CPWoKJJJc_RKFbHHi2ofTUa1aAqJYB67FumrJP4Biqef61LMPVt7xfnd0YB-spE2WS5qLxZdWTSaUErgeqxL4Zwhz_m3oEsuSwzjO8bOJUWdVppa6htc0ofasx12G5UKB6kZLpMJFlzUg-bezJGOxqmlMw4aCBp7cCFcT7jzTs2GC1syboRdmB31umC2yiI3gqjKCbWk9P3DPSHquXX-zGqsbn8KA9ZXZwKcNmylKc7vSDLWt9SY_Uu1hZiQCNWdphxKusi5Xmf7uY5xQ57Mc-18lLI07KbsqO2pDNL8NVbWj5Z8n11Orww_Y4RXX_yTMpmEJYaE9UvYcpj3mK3-IpjyME6DhcACJQ2SlDC-nlvLFNzb5NXUo3ncellN4FOOXKSdwqBM6PfhRx8MfrRk63PLemcCd73QGzthBw4Rfx9w4sFo4bZjqMpF8a_GU-eyWde6TuMRMpg1xWEzDPA8fVEd4pzLMr1lZxS4C1lGokfmYIqrnGdnIxGuY4W3FDLXSVvasM0RQuIlR9W7PyRNKB0dB_9vhSRXP1-bJZ4y8mSf-Wp7I4_8ug7zQDNLdihm7DPJSM0iwlieqPtqlkBeaQnrbUWOXQ_63OeRiufwX)

### Draw and edit any diagram by hand

You can do all of your work by hand, with no plugin and no import. That suits you when drawing is how you think, when a diagram needs a small edit, or when you work with people who use the web app only.

- Guides snap a shape into line with its neighbours as you drag, and show the gaps in pixels
- Containers, zones and pools grow and shrink with what you put in them
- Auto Layout arranges a connected diagram in one click
- Select a few shapes and save them as a template of your own, synced through your Google Drive once you connect it

The diagram in the picture comes from my [Data 360 Licensing](https://mateuszdabrowski.pl/docs/salesforce/data-360/config/licensing/) article.

![An architecture diagram in the Diagramforce editor with one shape held in the middle of a drag: dashed guides line it up with the shape beside it, two marks show 32px gaps to the shapes above, and the zone around it is highlighted. The shape's properties are on the left and the shapes panel on the right](https://mateuszdabrowski.pl/img/apps/diagramforce/draw.webp)

### Comment on a diagram and compare its versions

Right-click any shape or connector to add a comment with your name on it. Select a shape, and its own comments stand out while the rest fade. Compare, in the View menu, sets your diagram against another tab or an earlier version from Google Drive, and marks what was added, changed or removed. Present puts one diagram on the full screen, and it stays editable while you talk.

### Save to your browser or Google Drive, share with a link or an embed

Your diagrams save to your browser, or to your own Google Drive with a version history. A Diagramforce link holds the whole diagram and opens with no sign-in, and a Google Drive link shares the live file with the people you choose. Share also copies an embed code - a read-only view of the diagram for Notion, Confluence, SharePoint or your own site. You can export JSON, PNG, WEBP, SVG or an animated GIF, and import Mermaid (in beta).

### A Claude plugin that draws diagrams from your org

With the Diagramforce plugin, Claude draws the diagram for you. The plugin validates every diagram before it hands it over. It opens intact.

- Draws from a description, a screenshot, a whiteboard photo, or draw\.io or Mermaid source
- Reads your org through the Salesforce CLI on your machine (Flows, objects, Agentforce agents, Data 360 mappings and batch data transforms, data graphs, the role hierarchy, and the job schedules behind a latency timeline)
- Renders a diagram to PNG, WEBP or SVG in a headless browser, ready for your documentation
- Hands back an embed code for the page you are writing, when you ask for one

To install it, open Plugins in Claude, choose Add > Add marketplace, enter `MateuszDabrowski/claude` and install Diagramforce. [The marketplace](https://github.com/MateuszDabrowski/claude) always holds the latest release. For control over what gets installed, download the plugin file from Help → Diagram with AI in Diagramforce and add it with Add > Upload plugin - nothing changes until you upload a newer one.

Do you work with another LLM? The LLM Spec describes the diagram format in one document. Any model can write a diagram from it, and Diagramforce loads it. The validator, the org import and the image rendering come only with the plugin.

[See the plugin on GitHub](https://github.com/MateuszDabrowski/diagramforce/tree/main/claude-plugin/diagramforce)
[Read the LLM Spec](https://github.com/MateuszDabrowski/diagramforce/blob/main/DIAGRAM_JSON_SPEC.md)

### Works with SQL Studio and Slot

![SQL Studio logo](https://mateuszdabrowski.pl/img/apps/diagramforce-icon.webp)[SQL Studio](https://mateuszdabrowski.pl/sql-studio/#document)
My SQL editor for Marketing Cloud Engagement opens a query in Diagramforce as a data model, or as a lineage from each source field to the target.

![Slot app icon](https://mateuszdabrowski.pl/img/apple/slot/Slot_light.webp)[Slot](https://mateuszdabrowski.pl/slot/)
My Mac app for your Google and Microsoft accounts offers Diagramforce as an add-on for each account, with its own diagrams and its own Google Drive connection.

The diagrams in my articles also come with an Open in Diagramforce button. Take any of them as the starting point for your own.

### Nothing Reaches Me

Diagramforce has no server of its own, no user accounts, no cookies, and no analytics or tracking. The app is a set of static files, and Google is contacted only when you connect your own Drive. [Your data](https://mateuszdabrowski.pl/diagramforce/#your-data) below has the details.

### Free, Commercial Use Included

Diagramforce is free under the European Union Public Licence 1.2 (EUPL 1.2). Any use is allowed as long as it keeps my credit, commercial use included. The diagrams you make are yours. Read the [full text](https://github.com/MateuszDabrowski/diagramforce/blob/main/LICENSE) on GitHub, or the [Terms of Use](https://diagramforce.com/terms.html). The Diagramforce name and the MD logo are not part of the licence.

## How it compares

draw\.io and Lucidchart are the two general diagramming tools closest to Diagramforce.

![A Venn diagram of Diagramforce, Lucidchart and draw.io. Diagramforce and draw.io are free and need no account, Diagramforce and Lucidchart share Salesforce import, Lucidchart and draw.io share real-time co-editing, and no area holds all three](https://mateuszdabrowski.pl/img/apps/diagramforce/compare-light.webp)

Diagram: free with no account, import from a Salesforce org and real-time co-editing. Each tool has two of the three. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.TVLLboMwEPwVa3uzCGreqg-VjANVJCgVSXtpc7CABKQkIJNHq4p_725MmlxseTy7nhnvL5xA9B3QuEHfHUzdITjwTApLvTF6t67QrsPCY1pmaYHTwjAclhl9dstKsHOhDyzXacFqXRrWICNvsAOZ0SYtygOmfDQ5Ql3IEf3E1eELaVEgPq2itNrV2KCH87LvmmRr98OeauJ-gxg9OvBDG8pvCDuDmE4QLECMJ4RSuX0GqlNutromSRdtmcJRNDcBAYgBljb5obmo2GIN5_feOcfaCOGH_mw6VE-YmqXdIrkSZnLkj8f_hC6k620w8YZ0u3LA5Bucj4t46dFqn13I0F8EcaJ8zr_2nM-jtzhZogD0JNWN9xozqVT8_rq0vCDxfcvy7liJL8Pech51zVQchtIjWtuu2vYP)

|                          | Diagramforce                                                                                                                                                                                    | draw\.io                                            | Lucidchart                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------ |
| Price                    | Free                                                                                                                                                                                            | Free                                                | Free with three editable documents, then paid per user |
| Account                  | Not needed                                                                                                                                                                                      | Not needed                                          | Needed                                                 |
| Where your diagrams live | Your browser or your own Google Drive                                                                                                                                                           | Your device, your browser or your own cloud storage | Your Lucid account                                     |
| Salesforce shapes        | 1,700+ SLDS icons, with Data Views and Data Model Object packs                                                                                                                                  | A Salesforce shape library                          | A Salesforce shape library and templates               |
| Import from your org     | Flows, objects, Agentforce agents, Data 360 mappings, data model objects, batch data transforms, calculated insights and job schedules, data graphs, context definitions and the role hierarchy | No                                                  | Objects, on Enterprise plans                           |
| Real-time co-editing     | No                                                                                                                                                                                              | Yes, with Google Drive or OneDrive                  | Yes                                                    |
| AI                       | A [Claude plugin](https://mateuszdabrowski.pl/diagramforce/#claude-plugin), an LLM Spec for any other model, and headless rendering to an image                                                 | An MCP server and plugins for AI assistants         | Lucid AI                                               |
| Source code              | Open, under the EUPL 1.2                                                                                                                                                                        | Open, under Apache 2.0                              | Not published                                          |

- **Pick Diagramforce** if your diagrams are about Salesforce. It draws Flows, objects, Agentforce agents and Data 360 mappings from your org's metadata, and it is free with no account.
- **Pick draw\.io** if you need a free, general editor inside the tools your team already uses, like Confluence, Jira, Google Drive or VS Code.
- **Pick Lucidchart** if your company wants one managed diagramming suite, with real-time co-editing, single sign-on and its Salesforce integration on the Enterprise plan.

## Recent releases

### Diagramforce 1.30, released 9 December 2026

Draws Data 360 semantic models and their metrics, lets you plan a Gantt chart in days instead of dates, and shows Venns for UNION, INTERSECT and EXCEPT. The release also brings over a dozen smaller improvements and fixes.

- Draw a semantic model as a data model, or trace each metric back to the fields it uses.
- Plan a Gantt chart in Day 1, Week 1 or Month 1 when the project has no start date yet.
- Paste a query that combines tables with [UNION, INTERSECT or EXCEPT](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union), and the Venn draws one circle for each table.

### Diagramforce 1.29, released 4 December 2026

Lets you comment on any diagram, draws a timeline of when a new Data 360 record is usable, and imports Agentforce agents, SQL queries and Data 360 calculated insights. Its menus are reworked too.

- Right-click a shape or a line and choose Add comment. View > All Comments takes you through every thread.
- The Data 360 timeline shows, hour by hour, when a new record is ready to use in your org.
- Each Agentforce agent you pick becomes a map of its topics and the actions they run.

### Diagramforce 1.28, released 30 November 2026

Draws your Salesforce objects, Data 360 data model objects, batch data transforms or context definitions from one paste, and lets you embed any diagram in Notion, Confluence, SharePoint or your own site. The Claude plugin installs from its own marketplace.

- Paste one query result, and your Salesforce objects become a data model with their keys, their top 25 fields or all of them.
- Share gives you an embed code for a read-only view, and a diagram you share from Google Drive can stay up to date wherever it is embedded.
- To install the plugin, add the marketplace [MateuszDabrowski/claude](https://github.com/MateuszDabrowski/claude) in Claude and install Diagramforce.

### Diagramforce 1.27, released 9 November 2026

Draws Venn diagrams that show which rows a SQL join returns and makes complex diagrams easier to read. The Claude skill got enhancements worth updating to.

- Add a Venn diagram and light up the rows a [SQL join](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) returns.
- Line labels move to a clear spot on their own, and Auto Layout puts the most connected object in the middle of a data model.
- Diagrams Claude draws come out tidier, and Salesforce Flows convert with fewer gaps.

### Diagramforce 1.26, released 16 October 2026

Draws lines that are easier to follow, tidies more of a diagram with Auto Layout and maps fields through any data pipeline.

- Lines leaving one shape share a path and split near their targets, and lines of different colours never run on top of each other.
- Shapes with no lines line up in a grid beside the rest.
- A reminder tells you when a diagram lives only in this browser, which can clear it after a few weeks.

### Diagramforce 1.25, released 10 October 2026

Draws Flows with the new steps of Salesforce's Winter '27 release, and turns your role hierarchy into an org chart.

- The Claude skill saves a diagram as an image for you.
- Export the steps of a Flow to a spreadsheet.
- Load can replace the diagram you have open.

### Diagramforce 1.24, released 23 September 2026

Opens inside the [Slot](https://mateuszdabrowski.pl/slot/) Mac app and from Google Drive, shows a diagram full screen and lists a data model's relationships as a table.

- Right-click a Diagramforce file in Google Drive to open it.
- View > Present, or Ctrl+Enter (⌘Enter on a Mac), shows one diagram full screen.
- The Claude skill checks its diagrams more carefully before it hands them over.

### Diagramforce 1.23, released 24 August 2026

Lines up the lanes of a process diagram in one click and keeps a frame at the size you give it.

- Right-click a container and choose Match Container Height to give every lane the same top and height.
- Resize a frame yourself and it keeps that size, until you turn Auto size on again.
- Rename a tab from its menu.

### Diagramforce 1.22, released 2 August 2026

Draws your own org's Salesforce objects, Data 360 mappings, data graphs and Flows.

- Name the objects, and the Claude skill reads them from your org and drafts the data model.
- A Data 360 mapping shows every field on its way from the data stream to the data model object.
- Drop a diagram file anywhere on the window to open it.

### Diagramforce 1.21, released 26 July 2026

Diagramforce moves to diagramforce.com, turns a real Salesforce Flow into a diagram and gets a free Claude skill.

- The old address redirects, shared links keep working, and diagrams saved in your browser come across with one click.
- Drop a Flow file into Load, and it becomes a diagram in your browser, with nothing uploaded.
- The Claude skill builds a diagram for you, or rebuilds one from a screenshot.

### Diagramforce 1.20, released 19 July 2026

Gives Salesforce Flows a diagram type of their own, and adds seven official templates and ready-made objects.

- Flow lines show what they are, like a decision's outcome or an error path in red.
- Templates cover [Marketing Cloud Engagement Data Views](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/system-data-views/), Marketing Cloud Next mappings and a Data 360 contact mapping.
- Fields show their labels first, and View > API Names shows the API names.

### Diagramforce 1.19, released 30 June 2026

Starts a diagram from a template, compares two versions of a diagram and copies a table as Markdown.

- Compare a diagram with another tab or an older Drive version, with what was added, changed and removed in colour.
- Copy as Markdown puts a table on your clipboard for Confluence, Jira, Notion or GitHub.
- Double-click a data object to edit its fields in a table.

### Diagramforce 1.18, released 27 June 2026

Plans projects on a full Gantt chart, adds new shapes and copies your selection as a picture.

- Drag a Gantt bar to reschedule it, and link tasks with arrows.
- Table, Legend and Pill shapes work in every diagram type.
- Right-click a selection or use the copy shortcut, then paste the picture anywhere.

### Diagramforce 1.17, released 21 June 2026

Saves your diagrams to your own Google Drive if you want, and has a refreshed look.

- Connect your Drive to save every diagram and open it on any device.
- Share a diagram as a view-only or editable link, and go back to an earlier version.
- Everything still runs in your browser, and nothing leaves it unless you connect your Drive.

### Diagramforce 1.16, released 11 June 2026

Sorts your tabs into named, coloured groups and lets you edit fields in a table.

- Drag tabs in and out of groups, and export or import a whole group as one file.
- A data model's Table view lists every field and exports it to CSV.
- Edit names, types, keys and lengths in the table, and undo it all in one step.
- Hover over a line or its label to highlight both.

### Diagramforce 1.15, released 7 June 2026

Maps Data 360 data from source to activation with a new Data Mapping diagram.

- Lay out each step from source through data lake and data model objects to activations, with the type of every field mapping.
- Turn a data model into a data mapping in one click, and select a field to trace its whole path.
- Edit fields in a table, and import or export them as CSV.
- A guided tour helps on the first visit, and you can move around the canvas with the keyboard.

### Diagramforce 1.14, released 1 June 2026

Rotates text, Line shapes and annotations, and puts a caption on a Line shape.

- Type an angle, or turn a shape by 90 degrees with one click.
- Drop a shape just outside a container's edge, and it still lands inside, with an outline showing where.
- An annotation's text stays level however you turn its bracket.

### Diagramforce 1.13, released 30 May 2026

Saves your own templates and backs up all your work to one file.

- Save any group of shapes and lines as a named template, and drag it back from the stencil.
- Export your open tabs, saved diagrams and templates to one backup file.
- Importing a backup skips exact copies and renames clashes, so nothing is overwritten.
- Diagramforce reminds you from time to time to export a backup.

### Diagramforce 1.12, released 25 May 2026

Formats text in labels and draws crowded lines more clearly.

- Use bold, italic, strikethrough and code in labels, notes and annotations, and in exports too.
- Where two lines cross without joining, a small bridge shows they are separate.
- Save up to 12 colours as swatches under every colour picker.
- Install Diagramforce as an app and use it fully offline.

### Diagramforce 1.11, released 8 May 2026

Works offline after your first visit, and containers grow and shrink to fit what is inside them.

- A shape stays inside its container when you turn it into another kind of shape.
- Distributed Connectors spreads lines that meet at one point along the edge.
- Shift-click selects several shapes.
- Diagrams saved in your browser now keep for 90 days, up from 30.

### Diagramforce 1.10, released 3 May 2026

Builds RACI charts into org charts and lets you add your own details to person cards.

- A Task shape holds a task and the people and teams who work on it.
- Person and team cards carry R, A, C and I badges, and tags.
- Add your own label and value rows to a person card, in the order you want.
- Mark a card as vacant for an open position.

### Diagramforce 1.9, released 3 May 2026

Lets you add pictures to any diagram.

- Drop an Image shape and pick a PNG, JPEG, WebP or GIF file of up to 10 MB.
- Large pictures shrink on their own, so saves and exports stay small.
- Replace a picture in place, and give it a border and rounded corners.

### Diagramforce 1.8, released 24 April 2026

Lays out sequence diagrams in one click, closes several tabs at once and takes a diagram pasted as text.

- Paste a diagram's JSON or a Mermaid diagram straight into Load, with no file to save first.
- Save a diagram as a WebP picture, with or without a transparent background.
- Share links are shorter, and a broken link explains what went wrong.

### Diagramforce 1.7, released 20 April 2026

Lets you add clickable links to a diagram and works better on touch screens.

- A Link shape shows a label and opens its address in a new tab.
- Double-click a line's label to edit it in place.
- On a touch screen, a long press opens the menu for the selected shape or drags a shape from the stencil.

### Diagramforce 1.6, released 20 April 2026

Draws sequence diagrams, which show how systems talk to each other, message by message.

- Participants come in colours for generic, Salesforce, API and external systems, each with a lifeline.
- Add activation bars, and frames for loops, alternatives, options, breaks and parallel steps.
- A reply drawn back to the sender turns into a dashed line on its own.
- Mermaid import reads sequence diagrams too.

### Diagramforce 1.5, released 19 April 2026

Copies a shape together with its lines, and can show only the key fields of a data model.

- Clone with Connectors copies a shape with its lines, attached to the same neighbours or left loose.
- Duplicating a selection also copies the lines between the selected shapes.
- Show Key Fields Only shrinks each object to its primary and foreign keys.

### Diagramforce 1.4, released 16 April 2026

Edits labels right on the canvas, animates lines and exports animated GIFs.

- Double-click any label to edit it in place, over up to four lines.
- Turn on Animate Connectors, and the export becomes a GIF of the moving lines.
- A Line shape draws solid, dashed, dotted or broken lines in any colour and thickness.
- A link to Diagramforce shows a preview picture when you paste it into a chat or a post.

### Diagramforce 1.3, released 15 April 2026

Imports Mermaid diagrams, in beta, and lays out process diagrams more cleanly.

- Mermaid flowcharts and state diagrams become process diagrams, and entity-relationship diagrams become data models.
- Auto Layout puts each step closer to the steps it leads to, with fewer crossing lines.
- Start, intermediate and end events each get their own colour.

### Diagramforce 1.2, released 11 April 2026

Works on phones and tablets, and tells you when a diagram was saved in an older version.

- The phone layout has a menu button, a compact toolbar and touch-friendly placing of shapes.
- After a big update, Diagramforce tells you why your last session was reset.
- A public description of the diagram format lets an AI assistant draft a diagram for you to import.

### Diagramforce 1.0, released 7 April 2026

Diagramforce is out: a free diagramming tool for Salesforce that runs in your browser, with no account and no server.

- Draw architecture diagrams with more than 1,700 Salesforce icons, data models with relationship lines, and process diagrams.
- Draw org charts, and plan projects on a Gantt chart with tasks, milestones and dependencies.
- Work on several diagrams at once in tabs, in a light or dark theme.
- Save diagrams in your browser, export them as a picture, or share one with a link.

## Frequently asked questions

**Is Diagramforce free, also at work?**

Yes, commercial use included, as long as my credit stays. It is open source under the EUPL 1.2, and there is no subscription.

**Do I need an account or an install?**

No. Open [diagramforce.com](https://diagramforce.com) and start drawing. It is tested in Chrome, Vivaldi and Safari, keeps working offline once it has loaded, and you can install it from the browser as an app of its own.

**Can Diagramforce draw my existing Salesforce Flow or Data 360 mapping?**

Yes. Load the Flow's `.flow-meta.xml` file or its Tooling API response, or the metadata of your objects, your Agentforce agents, your Data 360 mappings, data model objects, batch data transforms and calculated insights, a data graph, a context definition or the role hierarchy, and Diagramforce draws the diagram. A SQL query draws as a mapping of the tables it reads, and the schedules of your Data 360 jobs as a timeline of when a new record is usable. The [Claude plugin](https://mateuszdabrowski.pl/diagramforce/#claude-plugin) fetches that metadata for you through the Salesforce CLI.

**Where are my diagrams stored?**

In your browser's storage, until you connect your own Google Drive. A browser can clear a site's storage after a few weeks without a visit. **Save a diagram you care about as a file, or connect Drive**. Diagramforce marks a diagram that lives only on your device.

**Can two people edit a diagram at the same time?**

No, not at the same time. A Google Drive link shares the live file with the people you choose, and a Diagramforce link gives them a copy of their own.

**Can I embed a diagram in Confluence, Notion or my own site?**

Yes. Share copies an embed code - a read-only view that shows the diagram alone, fitted to its frame, with a way to open it in Diagramforce. Nothing is uploaded - the diagram travels inside the code. A diagram you share publicly from Google Drive can get a live embed that always shows the latest version.

**Can I import a diagram from Mermaid or draw\.io?**

Mermaid source imports as an editable diagram, and the import is still in beta. It covers flowcharts, state, entity relationship and sequence diagrams and Gantt charts. There is no converter for draw\.io files, but the [Claude plugin](https://mateuszdabrowski.pl/diagramforce/#claude-plugin) reads a draw\.io source or a screenshot and redraws it.

**Does it work on a phone or a tablet?**

It opens and has a layout for small screens, and touch works with limits. Diagramforce is built for drawing with a mouse or a trackpad. Use a computer for anything more than a look or a small fix.

**Is Diagramforce a Salesforce product?**

No. It is my own project. It is not created, sponsored or endorsed by Salesforce, or otherwise affiliated with it.

**Does Diagramforce support \[feature X]?**

What Diagramforce does today is listed above. If the feature you need isn't there, write in - feature requests inform what ships next.

## Support

Found a bug? Open an issue on [GitHub](https://github.com/MateuszDabrowski/diagramforce/issues). For a question or a feature idea, email **support_diagramforce \[at] mateuszdabrowski.pl**. Help → Copy diagnostics in Diagramforce gives you a plain-text report of your version, browser and recent errors to paste in. It makes most issues quicker to diagnose.

## Your data

Diagramforce is a set of static files served from GitHub Pages through Cloudflare. Those two see what any web host sees when the files load - your IP address and your browser. Nothing else is sent, as there is no Diagramforce server to send it to.

Your diagrams live in your browser's storage. They leave it in three cases, each one started by you:

- **An export or a copy**, which hands the file or the image to you.
- **A Diagramforce link**, which holds the diagram after the `#` of the address. A browser never sends that part to a server, but anyone who has the link can open the diagram, and a link you have shared cannot be taken back.
- **Google Drive**, once you connect it. Diagramforce asks only for the files it created itself or that you opened with it, and saves your diagrams into your own Drive.

The [Privacy Policy](https://diagramforce.com/privacy.html) on diagramforce.com has the full text.

## Start drawing

[Open Diagramforce](https://diagramforce.com)
[View on GitHub](https://github.com/MateuszDabrowski/diagramforce)
