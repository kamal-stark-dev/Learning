# CSS (Cascading Style Sheets)

**CSS** is a style sheet language used to describe the presentation, design and layout of a document written in markup language like HTML.

Types of CSS -

- Inline CSS
- Internal CSS
- External CSS

Inline CSS has the highest priority, the internal CSS has second priority and the external CSS has the least priority.

## CSS Colors

1. `rgba` - red, green, blue, alpha (opacity)
2. `hsl` - hue, saturation, lightness
3. **Named colors** - red, green, tomato, olive etc.
4. **Hexadecimal (Hex)** - `#ff6347` (add extra 2 digits for opacity)

there are more types but these are the most common.

## z-index

z-index is used to specify the stack order of elements that overlap each other.

## Universal Selector

A universal selector is a selector that matches any element type.

```css
* {
  margin: 0;
  padding: 0;
  color: lightpink;
}
```

## 4 types of link states

1. `a:link` this is a normal, unvisited link.
2. `a:visited` this is a link visited by a user at least once.
3. `a:hover` this is a link when the mouse hovers over it.
4. `a:active` this is a link that is just clicked.

## CSS Counters

CSS counters are **CSS-maintained variables** whose values can be incremented by CSS rules to automatically number elements - such as headings, list items, or sections without JS.

```css
body {
  counter-reset: section; /* initializes counter to 0 */
}

h2::before {
  counter-increment: section; /* adds 1 for each h2 */
  content: "Section " counter(section) ": "; /* display the number */
}
```

## Keyframes

The `@keyframes` rule in CSS defines the intermediate steps of an animation sequence by specifying which styles an element should have at specific points in time.

```css
@keyframes fadein {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes bounce {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-30px);
  }
  100% {
    transform: translateY(0);
  }
}
```

Apply it to an element:

```css
.box {
  width: 100px;
  height: 100px;

  /* name | duration | timing-function | iteration-count */
  animation: bounce 1s ease-in-out infinite;
}
```

## Difference between Flexbox and Grid

Flexbox is **one-dimensional**, focusing on arranging items in a single row or column.

Grid is **two-dimensional**, managing layouts in both rows and columns simultaneously.

## Adding 3D transformations

To add a 3D transformation in CSS, combine the `perspective` property (which activates 3D space and depth) with the `transform` property using 3D functions like `rotateX()`, `rotateX()` or `rotateX()`.

```css
.scene {
  /* Sets the distance between the viewer and the z=0 plane.
     Smaller values = more dramatic 3D effect. */
  perspective: 800px;
}

.box {
  width: 200px;
  height: 200px;
  background: #3498db;
  transition: transform 0.5s ease;
}

.box:hover {
  /* Rotates the element in 3D space */
  transform: rotateY(45deg) rotateX(15deg);
}
```

## @media query

`@media` is a rule that applies specific styles only when a device matches certain conditions, such as screen width, height, orientation, or user preferences.

```css
/* Syntax */
@media media-type and (condition) {
  /* CSS rules go here */
}

/* Default mobile styles */
.container {
  width: 100%;
}

/* Applies on tablets and larger (768px and up) */
@media (min-width: 768px) {
  .container {
    width: 750px;
  }
}

@media (prefers-color-scheme: dark) {
  body {
    background: #121212;
    color: #ffffff;
  }
}

@media (orientation: landscape) {
  .banner {
    height: 50vh;
  }
}
```

Note: for media queries to work properly on mobile devices, include the viewport meta tag inside your HTML.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```
