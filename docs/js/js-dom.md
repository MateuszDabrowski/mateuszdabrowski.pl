# JS Document Object Model

> Explore, traverse and modify web pages with the power of JavaScript DOM properties and methods. With use cases for Marketing Cloud.

Source: https://mateuszdabrowski.pl/docs/js/js-dom/  
Author: Mateusz Dąbrowski  
Last updated: 2026-11-30  
Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)

Explore, traverse and modify web pages with the power of JavaScript DOM properties and methods.

## What is Document Object Model?

The Document Object Model (DOM) represents the structure of a web document and serves as its programming interface. In simpler words, it lets JavaScript talk with the HTML of the page. And that is huge, especially in the Marketing Automation world.

Why? Because it lets you manipulate your website in many ways - visible and not. Dynamic forms adapting to user actions, pages changing in real-time and enhanced data capture. All that (and so much more) is possible thanks to DOM access. So let's dive into details.

## Accessing the DOM

To start working with Document Object Model in JavaScript, you need to use one of the special objects - `window` (browser tab) or `document` (page within that tab). Each of those objects offers many methods that let you interact with a webpage.

JavaScript lets you capture specific parts of your website and make them accessible for all your scripting needs with the help of `document` object methods:

- **getElementById**: returns an element with matching id attribute (for example, elemnt with `id="emailAddressField"` using `document.getElementById('emailAddressField')`)
- **getElementsByTagName**: returns a collection of matching HTML tags (for example, all `<p>` tags using `document.getElementByTagName('p')`)
- **getElementsByName**: returns a collection of elements with matching name attribute (for example, all inputs with `name="email"` using `document.getElementByName('email')`)
- **getElementsByClassName**: returns a collection of elements with matching class attribute (for example, all elements with `class="hiddenContent"` using `document.getElementByClassName('hiddenContent')`)
- **querySelector**: returns an element with a matching CSS3 selector (for example, `<h2>` element that is within `<p class="hiddenContent">` using `document.querySelector(p.hiddenContent h2')` - notice the `.` prefix for a class). If there are multiple matching elements - it will return the first one.
- **querySelectorAll**: returns a collection of elements matching CSS3 selector (for example, all `<tr>` elements that are within elements with `class=".DataCell"` that are within an element with `id="attributes-repeater"` using `document.querySelectorAll('#attributes-repeater .DataCell tr')`)

> **Note: You Should Know**
>
> `querySelector` and `querySelectorAll` allow you to select elements using the power of CSS3. It means that you can go really specific with the proper syntax.
>
> You can select:
>
> 1. Tag by its name: `document.querySelector('body')`
> 2. Id with `#` prefix: `document.querySelector('#idName')`
> 3. Class with `.` prefix: `document.querySelector('.className')`
> 4. Tag with specific class by chaining: `document.querySelector('div.className')`
> 5. Element with two classes: `document.querySelector('.className1.className2')` (notice lack of space between classes)
> 6. Element that is direct child of another element: `document.querySelector('div > h2')` (notice the `>` symbol between tags)
> 7. Element that is any child another element: `document.querySelector('div h2')`
> 8. Element that is any sibling (has the same parent): `document.querySelector('p.className ~ h2')` (this will capture `h2` that is under the same parent as `p.className`)
> 9. Element that is adjecent sibling (has the same parent): `document.querySelector('p.className + h2')` (this will capture `h2` that is under the same parent as `p.className` and after that paragraph)
> 10. Element with specific attribute: `document.querySelector('[href]')`
> 11. Element with specific value of attribute: `document.querySelector('input[type="checkbox"]')`
> 12. One of the listed elements: `document.querySelector('ul, ol')`
> 13. All of the listed elements: `document.querySelectorAll('ul, ol')`
> 14. Elements targetet by [pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes): `document.querySelectorAll('a:visited')`
> 15. [Pseudo-element](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements): `document.querySelectorAll('h1::first-letter')`
> 16. Element with negated selection: `document.querySelector('.className:not(div)')`
>
> Sky is the limit, especially as you can chain all of the above into super query:
>
> ```js
> document.querySelector('#content > article > div:nth-child(20) a:nth-child(1) > code');
> ```
>
> However, whenever possible, optimise. Either by finding a better way to select the element or by adding an easily selectable attribute to that element in the page HTML.

As you can see, there are many options you can leverage.

### Should you use getElement or querySelector?

It depends on the purpose. The rule of thumb is that if one of the `getElement` selectors can do the job, it's a better choice performance-wise (the longer HTML, the bigger difference). However, for complex selections, the newer `querySelector` family might be better or the only possible choice.

```js title="Good use cases for the querySelector family"
// Instead of using three getElement selectors (that wouldn't even work in this example, more on that in the next paragraph)
document.getElementById('attributes-repeater').getElementsByClassName('DataCell').getElementsByTagName('tr');
// you should use a single querySelectorAll selector
document.querySelectorAll('#attributes-repeater .DataCell tr');

// There are also cases where querySelector is the only choice
document.querySelectorAll('input[type="checkbox"]');
```

As always, the devil lies in the details. While chained `getElement` selectors will have better performance than clean `querySelector`, there are three issues with the former:

1. Readability: after two or three chained selectors, the `getElement` chain gets really hard to read and debug; the natural CSS3 style of `querySelector` is straightforward.
2. Flexibility: you can only chain `getElements` on single element. Refering to the previous code sample, while the `.getElementsByClassName('DataCell')` called on single outcome of `.getElementById('attributes-repeater')` works, the collection it will return would crash the `.getElementsByTagName('tr')` as the chaining works only on single element scope.
3. Loopability: outcomes of `getElements` selection cannot be looped using [`forEach()`](https://mateuszdabrowski.pl/docs/js/js-loops/#foreach).

My approach is to use the more flexible and readable `querySelector` whenever performance is not a dealbreaker and switch where possible to the `getElement` toolset for use cases where the performance is crucial.

> **Note: You Should Know**
>
> You can assign your DOM selection to a variable. It allows you to reuse it in multiple places of your script and lets you limit the scope of the selection.
>
> You can do the latter by replacing the `document` object with your variable - it will look for matching DOM elements only within the outcome of the previous selection.
>
> ```js
> const form = document.querySelector('form');
> const divsInForm = form.querySelectorAll('div.legalNotice'); // Returns only div tags with legalNotice class that are within your form
> ```
>
> It works like chaining selectors and with the same limitation - you can chain only if the previous outcome is a single element.
>
> ```js
> /* ✅ Chain from a single element to a collection - same outcome as previous code snippet */
> document.querySelector('form').querySelectorAll('div.legalNotice');
>
> /* ❌ Chain from a collection to a collection - will throw TypeError */
> document.querySelectorAll('form').querySelectorAll('div.legalNotice');
>
> /* ✅ Chain from a single element (thanks to index) to a collection */
> document.querySelectorAll('form')[0].querySelectorAll('div.legalNotice');
>
> /* Of course, in real scenario, you should use a compound selector for the same result */
> document.querySelectorAll('form div.legalNotice');
> ```

Selecting elements is just the beginning. Once you pick them, you can [explore](https://mateuszdabrowski.pl/docs/js/js-dom/#exploring-the-dom), [traverse](https://mateuszdabrowski.pl/docs/js/js-dom/#traversing-the-dom) and [manipulate](https://mateuszdabrowski.pl/docs/js/js-dom/#manipulating-the-dom) the DOM. You can check what is available for the selected element with `console.dir(selectedElement)` in the developer console.

## Exploring the DOM

Once you select a page element, you can learn more about it, thanks to properties. There is a [long list](https://developer.mozilla.org/en-US/docs/Web/API/Element) of available features, so let's focus on the ones most useful in marketing automation and real-time personalisation world.

### attributes

With `.attributes` property you can list all HTML attributes on selected element in a NamedNodeMap. What is more, you can drill down on those details to get specific values:

```js
/* <main id="content" class="main-content" role="main">…</main> */
document.querySelector('#content').attributes;              // returns a Map with id, class and role
document.querySelector('#content').attributes.class.value;  // returns 'main-content'
```

You can also list the names of all available attributes using `.getAttributesNames()`. With `getAttrubute()` method you can pull a value of a specific attribute. Finally, there is a pair of condition checking methods: `hasAttributes()` that checks whether the selected element has any attribute and `hasAttribute()` that tells you if the selected element has a specified attribute.

```js
/* <main id="content" class="main-content" role="main">…</main> */
document.querySelector('#content').getAttributesNames();    // returns ['id', 'class', 'role']
document.querySelector('#content').getAttribute('role');    // returns 'main'
document.querySelector('#content').hasAttributes();         // returns true
document.querySelector('#content').hasAttribute('role');    // returns true
```

Those methods are helpful for non-standard attributes that don't have a dedicated shorthand.

### classList and className

The `.classList` property lets you directly list all classes assigned to the selected element (in the form of DOMTokenList). It is excellent when you want to [loop](https://mateuszdabrowski.pl/docs/js/js-loops/) through to find a specific class or [manipulate the DOM](https://mateuszdabrowski.pl/docs/js/js-dom/#manipulating-the-dom).

On the other hand, when you want to do a simple [check or condition](https://mateuszdabrowski.pl/docs/js/js-if-and-switch/), `.className` is a great shorthand returning all classes as a string.

```js
/* <div class="page-wrapper category-api document-page">…</div> */
document.querySelector('div.page-wrapper').classList;                           // returns an object with all the classes, length and value
document.querySelector('div.page-wrapper').classList.contains('document-page'); // returns true
document.querySelector('div.page-wrapper').classList.value;                     // returns 'page-wrapper category-api document-page'
document.querySelector('div.page-wrapper').className;                           // shorthand of the previous, returns 'page-wrapper category-api document-page'
```

The `.classList` property is the bread and butter of page manipulation, as it allows you to add, remove, replace and toggle classes on an element. Think of hiding and displaying elements, changing the styles and other dynamic scenarios. More on that, in the [changing attributes](https://mateuszdabrowski.pl/docs/js/js-dom/#changing-attributes) section.

### id and tagName

Similarly to class-related properties, `.id` property returns the value of the id attribute and `.tagName` property outputs the selected tag's name.

```js
/* <main id="content" class="main-content" role="main">…</main> */
document.querySelector('.main-content').id;      // returns 'content'
document.querySelector('.main-content').tagName; // returns 'main'
```

Those two are less frequently used and mostly have some value when [travelling through the DOM](https://mateuszdabrowski.pl/docs/js/js-dom/#traversing-the-dom).

### innerText and innerHTML

Another extremely important properties are `.innerText` and `.innerHTML`. They allow you to look into what is within the selected element.

`.innerText` returns a plain text version of element content (including all child tags). Think copy-pasting fragment of the page into a chat.

```js title="Example output for the header of this section"
document.querySelector('#innertext-and-innerhtml').innerText;
// returns ".innerText and .innerHTML"
```

`.innerHTML`, on the other hand, will return a full-blown HTML code of the selected element (including all child tags within). However, keep in mind that it will be the rendered HTML, not the original HTML (so the version adapted to your screen, your device, your context).

```js title="Example output for the header of this section"
document.querySelector('#innertext-and-innerhtml').innerHTML;
// returns ".innerText and .innerHTML<a class=\"hash-link\" href=\"#innertext-and-innerhtml\" title=\"Direct link to heading\"></a>"
```

While those are already useful for exploration,they shine when you want to [manipulate your page](https://mateuszdabrowski.pl/docs/js/js-dom/#changing-attributes). More on that later.

### hidden and style

Finally, there are landing page must-haves: `.hidden` and `.style`. Those two properties describe the CSS of the selected element.

`.hidden` is straightforward. It returns a boolean telling you whether the element is hidden from the frontend of the page.

`.style` is much deeper, as it returns an object with all possible **inline** CSS declarations for the element. You can then drill down to return a value of a specific declaration.

```js title="Example output for header of this section"
document.querySelector('#hidden-and-style').hidden;         // returns false
document.querySelector('#hidden-and-style').style.display;  // returns ''
```

As with properties mentioned previously, `.style` and `.hidden` truly shine when [manipulating the DOM](https://mateuszdabrowski.pl/docs/js/js-dom/#changing-attributes).

## Traversing the DOM

Think about the DOM as a complex hierarchy of elements. When you select a specific element, it is located somewhere within that hierarchy. And with the help of the properties, you can learn more about structure of that web and travel through it.

Before jumping to the how-to guide, let's first settle the DOM hierarchy naming convention.

```html title="HTML snippet"
<article class="main-page-content">
    <h1>Main Header</h1>
    <div>
        <p>
            <strong>Example paragraph</strong> with some written content and a <a href="https://mateuszdabrowski.pl">link</a>.
        </p>
        <p>
            Yet another paragraph of this article.
        </p>
    </div>
</article>
```

Let's select the `div` tag from the above structure using:

```js
document.querySelector('article.main-page-content > div'); // selects <div>
```

There are three relationships between the selected element and the rest of the code above:

1. The selected `div` tag is enclosed within `<article class="main-page-content">`. The tag higher in the DOM hierarchy is called a **parent**.
2. The selected `div` tag is not alone within the `<article class="main-page-content">` parent tag. There is also `h1`. The tags at the same level of the DOM hierarchy are called **siblings**.
3. The selected `div` tag has two `p` tags within itself. The tags lower in the DOM hierarchy are called **children**.

To sum up, our `div` tag has an `article` as a parent, `h1` as a sibling, and two `p` as children. Then, the first `p` has two inline children: `strong` and `a`.

Let's leverage all this information.

### parentElement

If you want to go up in the hierarchy from your selection, you can just use `.parentElement` (or `.parentNode`, which is nearly the same now).

```js
document.querySelector('article.main-page-content > div').parentElement; // selects <article class="main-page-content">
```

### previousElementSibling and nextElementSibling

For traversing the sibling elements, you can use either `.previousElementSibling` or `.nextElementSibling` to jump to the previous or next element. If there is no such element, you will get `null`.

```js
document.querySelector('article.main-page-content > div').previousElementSibling;   // selects <h1>
document.querySelector('article.main-page-content > div').nextElementSibling;       // returns null
```

> **Note: You Should Know**
>
> You can also encounter similar properties: `.previousSibling` and `.nextSibling`. That pair is operating on HTML Nodes and will return more then you might expect. For example, whitespace between the elements (`#text` node) or HTML comments. Unless you are sure you need it, `.previousElementSibling` or `.nextElementSibling` are better choice.

### All things children

When you want to go down in the hierarchy, you can use `.children` to get a collection of HTML elements.

```js
document.querySelector('article.main-page-content > div').children; // returns collection of two <p> tags
```

You can either [loop](https://mateuszdabrowski.pl/docs/js/js-loops/) through those or pick a specific child with an index. Helpful here can be `.childElementCount`, which will show you the number of elements selected.

```js
document.querySelector('article.main-page-content > div').childElementCount; // returns 2
```

The nice thing is that for the most popular selections - the first and last child - you can use a clean shorthands `.firstElementChild` and `.lastElementChild`.

```js
/* ❌ Unnecessary complex selection of the first and last child */
document.querySelector('article.main-page-content > div').children[0]; // selects first child
document.querySelector('article.main-page-content > div').children[document.querySelector('article.main-page-content > div').childElementCount - 1]; // selects last child

/* ✅ Optimised and readable selection of first and last child */
document.querySelector('article.main-page-content > div').firstElementChild; // selects first child
document.querySelector('article.main-page-content > div').lastElementChild;  // selects last child
```

> **Note: You Should Know**
>
> Like with sibling selection, here also you have set of similar properties - `.childNodes`, `.firstChild`, `.lastChild`. All three work on Nodes, so those will pick up not only elements but also text (whitespace) and comments. Unless you are sure you need it, `.children`, `.firstElementChild` and `.lastElementChild` are better choice.

### The power of DOM traversing

Ok, we know how to traverse the DOM, but why should we? Because sometimes you have to deal with a dynamic DOM and with traversing you can still leverage all [exploratory properties](https://mateuszdabrowski.pl/docs/js/js-dom/#exploring-the-dom).

```js
document.querySelector('article.main-page-content > div').parentElement.className; // returns "main-page-content"
```

You can also mix and match the traversing properties to jump multiple hierarchy levels.

```js
document.querySelector('article.main-page-content > div').firstElementChild.lastElementChild.href // returns "https://mateuszdabrowski.pl/"
```

Finally, you are not limited by the need to know the exact path from the currently selected element to another one **higher in the hierarchy** that you are interested in. You can leverage the `.closest` method to find it using the same CCS3 selection as with [`querySelector`](https://mateuszdabrowski.pl/docs/js/js-dom/#accessing-the-dom).

```js
document.querySelector('article.main-page-content > div').closest('.main-page-content'); // selects <article class="main-page-content">
```

Remember that `.closest` can return the initially selected element if it fulfils the new selection. If you want to stop it from happening, you can just chain it after [`.parentElement`](https://mateuszdabrowski.pl/docs/js/js-dom/#parentelement).

```js
document.querySelector('article.main-page-content > div').parentElement.closest('.main-page-content'); // selects <article class="main-page-content">
```

## Manipulating the DOM

Everything discussed up to this point is nice but not breathtaking. Time to change it and jump straight into the real reason it is worth learning about the DOM. The ins and outs of manipulating it with JavaScript methods.

### addEventListener

One of the critical manipulation methods for marketing automation is adding events with `.addEventListener`. This method lets you perform some actions (a function) given a specific behaviour (event).

In simpler words, you can tell the browser to execute a JavaScript function when the user clicks a button. Or moves the mouse out of the page to close it or change a tab. Or perform any event you configure. You do it by attaching an Event Listener to a document, window or selected element:

```js title="Example of attaching Click-based Event Listener on a <button> that logs click details to console"
document.querySelector('button').addEventListener('click', event => console.log(event));
```

> **Note: You Should Know**
>
> Using anonymous functions, like in the example above, is **not recommended**. Each anonymous function is unique for JavaScript, even if it has the same code within. This leads to two issues:
>
> 1. You may add multiple instances of the same anonymous function to a single element (no deduplication possible). It will lead to a negative performance impact and the function being triggered numerous times per single event.
> 2. You cannot remove anonymous Event Listener.
>
> In real-world scenarios, use named functions (unless you are absolutely sure what you are doing and have booked some time for debugging in the future):
>
> ```js
> const logEvent = event => console.log(event);
> document.querySelector('button').addEventListener('click', logEvent);
> ```
>
> It will allow you to easily remove Event Listener (by referencing the target, event type and named function) once it is no longer needed:
>
> ```js
> document.querySelector('button').removeEventListener('click', logEvent);
> ```

#### Event types

There are over a hundred available events that you can use, so I will focus only on the most useful for our Marketing Automation needs.

##### click

Capturing a `click` event is probably the most popular event in the world wide web. Technically, it's a shorthand for two separate events (that you can listen for separately) - `mousedown` and `mouseup`.

The interesting tidbit is that the event captures the number of consecutive clicks happening in short timeframe, so you can distinguish single, double, tripleclicks:

```js
const logClickCount = event => console.log(`Click count: ${event.detail}`);
document.querySelector('button').addEventListener('click', logClickCount);
```

##### submit

Another marketing must-have is the `submit` event. It is triggered on the valid submission of a form.

```js
const logSubmissionTimestamp = event => console.log(`Submission timestamp: ${event.timeStamp}`); // miliseconds since the page/script load
document.querySelector('form').addEventListener('submit', logSubmissionTimestamp);
```

The key feature with submit events is possibility to stop the default form processing with `.preventDefault` method:

```js {3}
document.querySelector('form').addEventListener('submit',
    event => {
        event.preventDefault();
        const formData = Object.fromEntries(new FormData(event.target));
        console.log(formData);
    }
);
```

This approach allows you to implement custom validation or data processing while benefiting from the HTML5 form backbone. Perfect when you want to push your form submission to a [Code Resource](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/code-resource/#good-form-backend-with-code-resource) asynchronously.

##### focus & blur

Other events that are very useful for forms (and more) are `focus` and `blur`. The first one is triggered when an element gets into focus; the other on the opposite. What does it mean? Let's say you have a form. When the user clicks on the input, that element gets focused. When he clicks on something else (another input, submit button, or just anywhere else), it triggers a `blur` event.

```js
const logInputValue = event => console.log(event.target.value);
document.querySelector('input[type="email"]').addEventListener('blur', logInputValue);
```

Using `blur` events can be great for triggering asynchronous checks on the provided data. For example, when the user finishes writing the email and goes to the following field, the Event Listener can then make an asynchronous call to the [Code Resource backend](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/code-resource/#good-form-backend-with-code-resource). It will look up whether the email is used by an existing contact or new record needs to be created in Salesforce Sales Cloud to generate the Contact ID and return it back to the form's hidden field.

##### mouseenter & mouseleave

With `mouseenter` and `mouseleave`, you can trigger events when the user moves the pointer in or out of a specific element. The caveat - there needs to be a pointer, so the solution is not working for touchscreen users.

Still, it can be used to capture which part of the website is getting hovered over with a mouse (and for how long) or to create those annoying pop-ups trying to guilt-trip you into staying on the page:

```js
const onLeavePopUp = alert('Sad Alert');
document.documentElement.addEventListener('mouseleave', onLeavePopUp);
```

Those are just a few key events that you can capture with `.addEventListener`. There is much more available, like `keydown` & `keyup`, `select`, `scroll`, `paste`, `error`. Check out the complete list on the [MDN](https://developer.mozilla.org/en-US/docs/Web/Events#event_listing).

### Changing attributes

Events are fantastic, but there is something even better. Attribute manipulation. With it, you can change your website in real-time according to your logic. How? By going one step further with what you have already learned.

For example, you can add, remove and toggle (add if it wasn't there or remove if it was) CSS classes with [`.classlist`](https://mateuszdabrowski.pl/docs/js/js-dom/#classlist-and-classname):

```js
/* <div class="page-wrapper category-api document-page">…</div> */
document.querySelector('div.page-wrapper').classList.remove('category-api');    // removes .categori-api
document.querySelector('div.page-wrapper').classList.add('category-api');       // adds .categori-api back
document.querySelector('div.page-wrapper').classList.toggle('category-api');    // removes .categori-api as it is on the element
```

And just like you could get custom [attributes](https://mateuszdabrowski.pl/docs/js/js-dom/#attributes), you can also create them with `.setAttribute`:

```js
/* <main id="content" class="main-content" role="main">…</main> */
document.querySelector('#content').setAttribute('data-columns', '3'); // adds data-columns="3" attribute
```

Probably the most useful manipulation feature is possibility to alter the properties:

```js
/* <input type="checkbox" id="isOptedIn" name="isOptedIn"> */
document.querySelector('#isOptedIn').required;          // returns false, as checkbox is not required
document.querySelector('#isOptedIn').required = true;   // makes the checkbox required

document.querySelector('#isOptedIn').checked;           // returns false, as checkbox is not checked
document.querySelector('#isOptedIn').checked = true;    // checks the checkbox

document.querySelector('#isOptedIn').hidden;            // returns false, as checkbox is not hidden
document.querySelector('#isOptedIn').hidden = true;     // hides the checkbox
```

You can do the same with [`.innerText`/`.innerHTML`](https://mateuszdabrowski.pl/docs/js/js-dom/#innertext-and-innerhtml), [`.style.display`](https://mateuszdabrowski.pl/docs/js/js-dom/#hidden-and-style) and more.

Finally, you can mix DOM manipulation methods and change attributes in response to specific [events](https://mateuszdabrowski.pl/docs/js/js-dom/#event-types):

```js {5}
document.querySelector('form').addEventListener('submit',
    event => {
        event.preventDefault();
        const formData = Object.fromEntries(new FormData(event.target));
        event.target.innerText = 'Submitted!'; // Replaces whole form with "Submitted!"
    }
);
```

Document Object Model can be used to adapt your website in real-time, fill in hidden fields with backend calls or even automate your processes through developer console. You are only limited by your imagination (and website performance).

## Marketing Cloud Use Cases

1. [Tailor with Data](https://mateuszdabrowski.pl/docs/js/snippets/tailor-with-data/) - leverage DOM manipulation and personalisation strings to create dynamic experiences for your customers.
2. [Export, Import & Document SFMC Roles](https://mateuszdabrowski.pl/docs/salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles/) - Backup, clone and move cross-account the Salesforce Marketing Cloud roles. In seconds, thanks to DOM.
