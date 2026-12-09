# MCP Serverside Code Basics

> Wrap your head around the core feature of Marketing Cloud Personalization (Interaction Studio) and build the bridge between marketer and customer.

Source: https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-personalization/serverside-code-basics/  
Author: Mateusz Dąbrowski  
Last updated: 2026-12-09  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

## MCP Serverside Code Purpose

Whether you are creating a Web, Serverside or Triggered Campaign Template in the Marketing Cloud Personalization (formerly Interaction Studio), you start with the Serverside Code tab. It is the true heart of the MCP (Marketing Cloud Personalization) platform responsible for delivering data-driven personalisations.

The developer can use the Serverside Code to:

- leverage user profile and behavioural data
- lookup company catalog data
- build campaign configuration and use provided data
- select and pull Einstein Recipe recommendations

to output a transformed payload containing everything needed for a unique experience for each customer.

![Architecture diagram titled Marketing Cloud Personalization: Serverside Code Purpose. Profile Data, Behavioral Data and Catalog Data flow into the Serverside Code. The code works both ways with the Campaign Configuration and with Einstein Recipes. It outputs the Campaign Payload, which a Serverside Campaign delivers as is, a Triggered Campaign puts into a Data Extension, and a Web Campaign uses in its Clientside Code and Handlebars.](https://mateuszdabrowski.pl/img/article/article-image-mcp-serverside-purpose-light.webp)

Diagram: the data, configuration and Einstein recommendations the Serverside Code turns into the Campaign Payload, and where each campaign type takes it. [Open in Diagramforce](https://diagramforce.com/#diagram=v2.1Vhbb9owFP4rlre9TAnLjUB5qNTSdntoNdR16qR1Qg4xYC0kUezQ0on_vuNcIBAoWYHCkJrU9rF9vu9ccuw_eIxbuoIJvLBeM7WahhV8Co3EmQWwgtpeELsoNQrx2HMCroW-0WgMfcylqA3sok4chQGnMF0iIVFvyARQHEeyK2P4Rpohh_dZKtLGrZ-pOoIJj2rZ9AVLKziUok-4ZVgKnsgXqM5l3yNuWYam4CF0NqHzGd6aBh1EjnrycbcZDOzQB6l3-kXDbJ9A60ouo-CP0NnQpE4fpE4TLuhIjZmCVIDjUTXtURAnPlc5jVgfREFNmPpDThAQXXg6nSoFhHolhHVjBULTXo9wvTUSZFf2uVmvZ8iaO0cGqaEP-WsOrRB1JWx6YqkcnGE1E3C2VQJ3Lh813AIBJXkuGul2oXUPC9fqsMZXOWsYUSlcKT4ecAwIH_CnUxkRM0Y7KSYks8WMxuSX0qg3XkXjnDSHDsmYQVJ-mTVT2usoaXMp_y2CsAvpshsOIQ2XODzPIBJvfzT2YGEvGGxg0TaNI2URYseNe6IL2XJUIrCdgtsje4HfZ4NqgQtsbcPdLAfdLrS24a5HRiFhA38Fb-kAJEOJL44W83xbvzT0nTHo0oohvCWBZvLLCWxYjZPG1ZYEkpA-lchb-pbsxe8o82GU-RXD9vhcLwdQYu8yG0C3FApryvfidCGZeAFxK_qdaa9ir26vZc9I6TNy_i7OrMs5f7PWNvxFtBdE7vrA7cwQ7t75-MzBqyU-q6mt4K_ZPFzcymaXi4iSEX8xfjM6d0mjgp18pws428JW1EWEI8ZX7mL9U405Zpw5zGMCaE8bUFYWSuiIDQZyw4qef5yWcwgv10p3ObR9G60TC8R8ESCSlBXo8klQnxc-j_sz3yN1Kib84zNcCAIlo91TZ9_m-s7BJZwJnFwZ9cXsq_zgQ9mNvsDDow6J3iD2mK8unfOyi5LaNfN_48Qwpqbpyvy-YS4fBpGcIl-qEwgRjBbuIrIiqigFJwspkhjZl4-SKQ1QDb-XQ6eJR90Qf0gEKCXn9fL-KIh9N0kYZ7IrIi6Lwa-aC8CWz2IbkRUmHDm0pfPRRmRz-WMGlp5b1GLxvRlZftYpqgxZdyg24fJoX2wCpmR3g9ktMMgk04kYgoArL6GQhlQbXSNVt-Dfa_iz0XMSYLthxKXqclldgZMS2DIjhVX_S1aWquXXkLLC_-erHiYEglio5Up2c05eqfYKfAtrHw5iqeTbHcLi0ocDWCiKdgctXfSNQf2aTv8C)

---

## MCP Serverside Code Basics

All the above things are done within the Serverside Code tab of the MC Personalization Template creation UI with TypeScript programming language and built-in functions. Don't worry if you don't know TypeScript - basic knowledge of modern JavaScript is enough to create good templates.

> **Note: You Should Know**
>
> Open Time Email Campaigns are using different, older system. I covered its details in a [separate guide](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-personalization/open-time-email/).

When you open the Serverside Code tab in a new Template creation screen for Web, Serverside or Triggered Campaign within the Marketing Cloud Personalization, you will be greeted by a bit intimidating interface. Let's start by breaking it down section by section:

![Marketing Cloud Personalization Serverside Template UI screenshot](https://mateuszdabrowski.pl/img/article/article-image-is-serverside-template-ui.png)

1. The middle pane contains your TypeScript code responsible for all the magic happening on the server side.
2. Within the middle section (1), you will see two sections. The first one is responsible for defining the Campaign configuration form. In the screenshot above, a `header` field is defined as a `string` and decorated with a custom title.
3. The form definitions you develop (2) will be available for a preview on the left pane. This section lets you see what the Campaign Configuration screen will look like and enables you to fill it in to see the interactions.
4. Returning to the middle section (1), below the configuration form definitions (2), you will find the `run` function with `context` being passed as an argument. This is where you can optionally transform or enrich the data captured from the configuration form. The `context` provided to the function contains triggering event data and access to many helper functions to bring your template to the next level. You can also add properties (for example, debugging details) to the returned object to make them available in the payload (5).
5. The bottom part of the right pane displays the Payload Preview. It is updated in real-time as you write your TypeScript (1) or change the configuration (3). it is an excellent way to validate whether you are getting the desired outcome.
6. If your template leverages user or catalog data (for example, user attributes for personalisation or anchored recipes) to see the proper payload, you must provide example data. The top section of the right pane lets you do it. You can add the IDs and see the payload (5) adapt to the simulated scenario.

The final outcome of your work in this tab is the personalised payload (5). Depending on the type of campaign this template is for, it will either be delivered as is (Serverside), put into a Data Extension (Triggered Campaign) or be available to leverage for logic in Clientside Code and experience in Handlebars tabs (Web Campaign).

> **Note: You Should Know**
>
> If you don't see `experience` or `campaign` in the payload object (5), it means there is a bug in your template code (1).
>
> If you don't see the configuration form preview (3) updates despite making changes in the serverside code (1), MCP probably froze. Check whether you are still logged in to the MC Personalization (MCP session length is shorter than MCE's). If yes, cut (`ctrl`/`cmd` + `x`) your whole serverside code, provide any symbol (like `a`) to overwrite the cache and replace it back by pasting the code (`ctrl`/`cmd` + `v`).

---

## Writing Serverside Code

As mentioned above, when you create a new Web, Serverside or Triggered Campaign Template and view the Serverside Code tab, you will get a concise and simple code snippet:

```ts
export class NewTemplate implements CampaignTemplateComponent {

    @title("Example Field")
    header: string;

    run(context: CampaignComponentContext) {
        return {};
    }

}
```

There is a collection of much more complex [Global Templates available](https://github.com/MateuszDabrowski/mcp-campaign-templates) that are great starting points for building actual campaigns, but here we will start with the base snippet and build up from it for learning purposes.

There are three critical parts of that snippet:

```ts {3-5,7-8,10}
export class NewTemplate implements CampaignTemplateComponent {

    // 1: field configuraiton
    @title("Example Field")
    header: string;

    run(context: CampaignComponentContext) {
        // 2: run block

        return {}; // 3: return statement
    }
}
```

### 1. Field Configuration

The field configuration lets you add properties that will become part of the campaign configuration form used by marketers to set the experiences. It is the primary data input; MCP will directly pass all properties you add here to the campaign response.

[Learn more](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-personalization/serverside-code-properties/)

### 2. Run Block

Run block has access to the context object containing trigger event details and MC Personalization data. It can also pull information configured in the properties by the marketer. With all of this, you can use it to enrich and transform the data that the campaign will return.

### 3. Return Statement

Return statement within the run block lets you add custom properties to the final campaign payload. Whatever you add to the returned object will be available along with the properties from the field configuration section.

> **Note: You Should Know**
>
> The run block execution works differently during the template creation and campaign configuration. When the marketer configures the campaign, MCP applies the changes executed within the run in real time - this may lead to content changes or even the removal of field input. You shouldn't transform the data in the fields directly but rather do it on new variables:
>
> ```ts {8,10} title= "Transform field values using the new variable"
> export class PersonalizedOverlay implements CampaignTemplateComponent {
>
>     @title("Personalized Header")
>     @subtitle("Use {firstName} to insert first name personalization")
>     initialHeader: string;
>
>     run(context: CampaignComponentContext) {
>         let header = this.initialHeader.replace(/{firstName}/g, context.user.attributes?.firstName || 'Trailblazer');
>
>         return { header };
>     }
> }
> ```
>
> This way, the configured field will stay as it is, but in the final campaign payload, you will also have the transformed variable for use.
>
> Keep this in mind when you have to provide a payload according to a specification (e.g. in the Serverside Campaign Template). If you want to make any transformations to a manual input, add some prefix to the property in the field configuration section (e.g. `initial`) and output the expected name only through the return statement of the run block, as shown in the snippet above.

With the basics of Serverside Code processing, you are ready to start coding. Next step - build MCP Campaign Template inputs with [Serverside Code Properties](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-personalization/serverside-code-properties/).

---

## All MCP Serverside Code Guides

---

## Learn more

Here, I want to share a few of my favourite sources focusing on MCP Serverside Code and its use in Campaign Templates:

1. My [MCP Campaign Templates and code snippets](https://mateuszdabrowski.pl/docs/category/salesforce/marketing-cloud-personalization/snippets/)
2. My [GitHub repository](https://github.com/MateuszDabrowski/mcp-campaign-templates) with Global and Custom Templates
3. Christoper's Long [GitHub repository](https://github.com/christopher-longSFDC/mcp/) with Complex Templates
4. Salesforce Japan [Template Catalog](https://is-template-guide.herokuapp.com/en/) with Web Campaigns

Found other inspiring MCP Serverside Code examples? Let me know!
