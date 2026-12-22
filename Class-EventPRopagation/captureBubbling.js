grandparent.addEventListener(
  "click",
  function () {
    console.log("Grandparent");
  },
  false,
);

parent.addEventListener(
  "click",
  function () {
    console.log("Parent");
  },
  true,
);

child.addEventListener(
  "click",
  function () {
    console.log("Child");
  },
  false,
);
