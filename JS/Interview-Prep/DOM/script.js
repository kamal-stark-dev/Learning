document.title = "Updated DOM";

// getElementById
const mainHeading = document.getElementById("main-heading");
mainHeading.textContent = "Updated Heading";
mainHeading.style.textDecoration = "underline";
mainHeading.onmouseover = function () {
  this.style.color = "red";
};

// Note: whenever we style elements using the style property the styles are always added as inline css to that element

// getElementsByClassName
const listItems = document.getElementsByClassName("list-item");

for (let i = 0; i < listItems.length; i++) {
  listItems[i].style.backgroundColor = i % 2 == 0 ? "lightblue" : "lightpink";
}

// getElementsByTagName
const images = document.getElementsByTagName("img");

for (let i = 0; i < images.length; i++) {
  images[i].style.width = "350px";
}

// querySelector - returns the first element if there are many of mentioned type
// Note: we need to use `#` for id, `.` for class and tagname directly
const boxElem = document.querySelector("#box");
boxElem.style.height = "200px";
boxElem.style.width = "200px";
boxElem.style.backgroundColor = "cyan";
boxElem.style.fontSize = "2rem";

// querySelectorAll - returns all the elemnts of the mentioned type

// parent and children elements
const parent = document.querySelector("#container");

const children = parent.children;
console.log(children);

if (children) {
  const childrenOne = children[0];

  const parent = childrenOne.parentElement;
  console.log(parent);

  const siblingOfChildrenOne = childrenOne.nextElementSibling;
  console.log(siblingOfChildrenOne);

  // similarly we get get the previous sibling using `previousElementSibling`
}

// create new element - createElement
const divElement = document.createElement("div");
divElement.className = "grey-box"; // note we can't use `class` as class is reserved JS keyword
divElement.setAttribute("id", "grey-box");
divElement.setAttribute("title", "Grey Box Div");

// styling divElement
divElement.textContent = "Dynamically added div element.";
divElement.style.color = "white";
divElement.style.backgroundColor = "grey";
divElement.style.padding = "1rem";
divElement.style.marginTop = "1rem";

console.log(divElement);

// adding dynamically created element in our website
// parent.appendChild(divElement);

// we can also use `append` for the same (note: we can add text directly in append as well)
// we can also pass multiple elements/texts in one append call

parent.append(divElement, "Text 1", "Text 2");

// if we want to insert it before a child element then we can use `insertBefore(newlyCreatedElement, referenceToChlidELement);`

// eventListeners
const btnElem = document.createElement("button");
btnElem.textContent = "Click me!";

btnElem.addEventListener("click", () => {
  alert("Button Clicked!");
  btnElem.textContent = "Done!";
  btnElem.disabled = true;
});

document.body.append(btnElem);
