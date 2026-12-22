const grandparent = document.querySelector("#grandparent");
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

// Event Capturing
grandparent.addEventListener(
  "click",
  function () {
    console.log("Grandparent clicked");
  },
  true,
);

parent.addEventListener(
  "click",
  function () {
    console.log("Parent clicked");
  },
  true,
);

child.addEventListener(
  "click",
  function () {
    console.log("Child clicked");
  },
  true,
);
