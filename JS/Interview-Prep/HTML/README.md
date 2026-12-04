# HTML - Hypertext Markup Language

HTML is the primary language used to build websites, how it works is we put all your website content in your html file and then we use a internet browser (chrome, edge, safari etc.) to open that file and display the resulting website.

The _Hypertext_ in HTML refers to having clickable links that connect documents and web pages to one another.

The _Markup_ in HTML refers to the system of tags used to define the structure and meaning of content on a webpage.

**Tags** - special keywords enclosed inside angle brackets(<>) that tell a web browser howt to structure and display content on a webpage.

## Boilerplate HTML

Below is the boilerplate HTML code that we generally start with:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body></body>
</html>
```

1. `<!doctype HTML>` we put this tag at the very top of a page to tell the browser to use standards mode (also called **no-quirks mode**) instead of quirks mode.

   Without it, browsers can fall back to old rendering habits from the 1990s that break modern layouts and CSS.

2. `<html></html>` the html tag contains all the content on the page like the head and the body tags. It is also called the root element of the website.

3. `<head></head>` the head tag stores all the meta information about the website.

4. `<body></body>` the body tag contains the main content that we see on the website.

## Storage

There are two types of Web Storage in HTML5

1. **Session storage**: It store data of the currect session only.
2. **Local storage**: localStorage object stores the data with no expiration date.

## Semantic Elements

Semantic elements are those that clearly describe their meaning in human- and machine-readable way. Making it easier for the developers and the browsers to understand the structure of the website.

Ex: header, footer, section, nav, article etc.

These tags enhances the accessiblity and the SEO of the website.

## Meta Tags

Meta tags are used to define the metadata (data about data) for an HTML document. These tags are placed inside the `<head>` section, and are invisible to users on the page itself, but they give browsers, search engines and social media platforms essential information on how to display, index, and share the webpage.

## Use of alt attribute

The alt attribute in images is used to specify the alternate text for an image. It is useful when the image is not displayed as this alt text is shown instead. Moreover, it is also read by screenreaders and gives the crawlers more information about the image and is also helpful for people with visual impairment.

## Image map

An image map is a single image with multiple clickable regions (called "hotspots") that link to different destinations or trigger JS actions.

```html
<img src="workplace.jpg" alt="Workplace desk" usemap="#workmap" />

<map name="workmap">
  <area
    shape="rect"
    coords="34,44,270,350"
    alt="Computer"
    href="computer.html"
  />
  <area shape="circle" coords="337,300,44" alt="Coffee" href="coffee.html" />
  <area
    shape="poly"
    coords="130,147,200,107,254,219"
    alt="Notepad"
    href="notes.html"
  />
</map>
```

## iframe tag

An iframe tag is used to display a web page within a web page.

Usage:

```html
<iframe src="www.example.com"></iframe>
```

## Difference between absolute and relative URL

An **absolute URL** includes the full web address, from http protocol to the domain-name whereas a **relative URL** specifies the location relative to the current web page.

Example:

```
<a href="https://www.domain.com/path/to/file">
  Absolute URL
</a>
<a href="./path/to/file">
  Relative URL
</a>
```

## Difference between link and anchor tag

The anchor tag (\<a>) is used to create a hyperlink to another webpage or to a certain part of webpage.

The link tag (\<link>) defines relationships between the current HTML document and external resources such as stylesheets, icons, or manifests. (Placed inside \<head> tag)

Example:

```html
<head>
  <link rel="stylesheet" href="styles.css" />
</head>

<body>
  <a href="https://www.example.com"></a>
</body>
```

## Difference between figure and image tag

The \<img> tag directly embeds a single image into the HTML document.

Supported content: **Images only (e.g., .jpg, .png, .webp, .svg)**

The \<figure> tag semantically groups standalone visual or illustrative content as single unit. Supports an official **caption** via the <figcaption> child tag.

Supported content: **Images, multiple images, videos, audio, charts, tables, or code blocks.**

Example:

```html
<img src="company-logo.png" alt="Acme Corp Logo" width="150" height="50" />

<figure>
  <img src="q4-revenue.png" alt="Bar chart showing Q4 revenue growth" />
  <figcaption>Figure 1: Q4 revenue increased by 35% compared to Q3.</figcaption>
</figure>
```

## Handling events in HTML

To handle events in HTML we use JS. We either use events such as `onClick()`, `onChange()`, `onDblClick()` etc. or we can add **event listeners** to the elements.
