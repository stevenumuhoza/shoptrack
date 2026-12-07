// Part 2::  conditionals & Loops

// Task 1

function getDiscountRate(tier) {
  switch (tier) {
    case "gold":
      return 0.1;
      break;

    case "silver":
      return 0.05;
      break;

    case "bronze":
      return 0;
      break;
    default:
      return 0;
  }
}

console.log(getDiscountRate(customers[0].tier));
console.log(getDiscountRate(customers[1].tier));
console.log(getDiscountRate(customers[2].tier));
console.log(getDiscountRate(customers[3].tier));
console.log(getDiscountRate("platinum"));
console.log(getDiscountRate(""));

// Task 2

function stockLabel(stock) {
  if (stock === 0) {
    return "Out of stock";
  } else if (stock >= 1 && stock <= 5) {
    return "Low stock";
  } else if (stock >= 6 && stock <= 20) {
    return "In stock";
  } else if (stock > 20) {
    return "Plenty";
  }
}

console.log(stockLabel(products[0].stock));
console.log(stockLabel(products[1].stock));
console.log(stockLabel(products[2].stock));
console.log(stockLabel(products[3].stock));
console.log(stockLabel(products[4].stock));

// Task 3
function countInStock(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].stock > 0) {
      count++;
    }
  }
  return count;
}

console.log(countInStock(products));

// Task 4
function findFirstOutOfStock(list) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].stock === 0 || list[i].stock === null) {
      return list[i];
      break;
    }
  }
}
console.log(findFirstOutOfStock(products));

// Task 5
function printNamesExcept(list, category) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].category === category) {
      continue;
    } else {
      console.log(list[i].name);
    }
  }
}
printNamesExcept(products, "displays");

// Task 6
function sumQuantities(order) {
  let totalQty = 0;
  for (let i = 0; i < order.items.length; i++) {
    totalQty += order.items[i].qty;
  }
  return totalQty;
}
console.log(sumQuantities(orders[0]));
console.log(sumQuantities(orders[1]));
console.log(sumQuantities(orders[2]));
console.log(sumQuantities(orders[4]));

// Task 7
function orderTotal(order, list) {
  let total = 0;

  for (let i = 0; i < order.items.length; i++) {
    for (let j = 0; j < list.length; j++) {
      if (order.items[i].productId === list[j].id) {
        total += list[j].price * order.items[i].qty;
        break;
      }
    }
  }

  return total;
}
console.log(orderTotal(orders[0], products));
console.log(orderTotal(orders[1], products));
console.log(orderTotal(orders[2], products));
console.log(orderTotal(orders[4], products));

// Task 8
function countdownStock(n) {
  while (n > 0) {
    console.log(n);
    n--;
  }

  console.log("Sold out!");
}
countdownStock(5);

// Task 9
function askUntilValid() {
  let number;

  do {
    number = Number(prompt("Enter a number between 1 and 10:"));
  } while (Number.isNaN(number) || number < 1 || number > 10);

  return number;
}
console.log(askUntilValid());

// Task 10
function multiplicationTable(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";

    for (let j = 1; j <= n; j++) {
      row += `${i * j}\t`;
    }

    console.log(row);
  }
}
multiplicationTable(5);

// Part 3: Functions & Scope

// Task 1
function formatPrice(amount) {
  let amountString = String(amount);
  let formatedPrice = "";
  let count = 0;

  for (let i = amountString.length - 1; i >= 0; i--) {
    formatedPrice += amountString[i];
    count++;

    if (count % 3 === 0 && i > 0) {
      formatedPrice += ",";
    }
  }

  let reverseFormatedString = "";
  for (let i = formatedPrice.length - 1; i >= 0; i--) {
    reverseFormatedString += formatedPrice[i];
  }

  return `RWF ${reverseFormatedString}`;
}
console.log(formatPrice(15000));
console.log(formatPrice(65000));
console.log(formatPrice(280000));
console.log(formatPrice(1000000));

// Task 2
function formatDate(dateString) {
  let dateArray = dateString.split("-");
  let year = dateArray[0];
  let month = dateArray[1];
  let day = dateArray[2];

  let monthsArray = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  for (let i = 0; i < monthsArray.length; i++) {
    if (i + 1 === toNumber(dateArray[1])) {
      month = monthsArray[i];
    }
  }
  return `${day} ${month} ${year}`;
}
console.log(formatDate("2026-11-02"));
console.log(formatDate("2026-01-15"));
console.log(formatDate("2026-06-25"));

// Task 3
function slugify(text) {
  //   let lowercasedText = text.toLowerCase().trim();
  //   let textArray = lowercasedText.split(" ");
  //   let resultText = textArray.join("-");
  //   return resultText;

  return text.trim().toLowerCase().split(" ").join("-");
}
console.log(slugify("27 inch Monitor"));
console.log(slugify("Wireless Mouse"));
console.log(slugify("  Mechanical Keyboard  "));
console.log(slugify("Laptop Stand"));

// Task 4

// We need to calculate the sum of all passed arguments, but we don't know exactly how many there will be.
// Instead of using rest parameters, we use the arguments object, a special object available inside regular functions.
// It contains all the values passed to the function, allowing us to access and loop through them using arguments.length and arguments[i].

function sumAll() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}
console.log(sumAll(1, 2, 3));
console.log(sumAll(10, 20, 30, 40));
console.log(sumAll(5, 15));

// Task 5: Higher-Order Functions and Callbacks

function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
    fn(i);
  }
}
repeat(function (i) {
  console.log(i);
}, 3);

// Task 6: creating our own map()
function applyToEach(list, fn) {
  let resultArr = [];
  for (let i = 0; i < list.length; i++) {
    resultArr.push(fn(list[i]));
  }
  return resultArr;
}

let doubled = applyToEach([1, 2, 3], function (i) {
  return i * 2;
});
console.log(doubled);

let productNames = applyToEach(products, function (product) {
  return product.name;
});
console.log(productNames);

// Task 7;
function createIdGenerator(prefix) {}

// Task 8: creating counter using closures

function makeCounter() {
  let count = 0;

  return {
    increment: function () {
      count++;
      return count;
    },

    decrement: function () {
      count--;
      return count;
    },

    getValue: function () {
      return count;
    },
  };
}
let counter = makeCounter();
console.log(counter.getValue());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.getValue());

// Task 9: creating function that runs only once

function once(fn) {
  let hasRun = false;
  let result;

  return function () {
    if (hasRun === false) {
      result = fn();
      hasRun = true;
    }

    return result;
  };
}
function greet() {
  console.log("Hello!");
  return "Greeting completed";
}

let greetOnce = once(greet);
console.log(greetOnce());
console.log(greetOnce());
console.log(greetOnce());

// Task 10: Understanding Global and Local Scope

// Global variable: declared outside the function.
var message = "I am a global variable";

function scopeDemo() {
  // Local variable: declared inside the function with the same name.
  var message = "I am a local variable";

  // Prints the local variable.
  console.log(message);

  // Creating a variable without declaring it.
  accidentalVariable = "I was created without declaration";

  console.log(accidentalVariable);
}

// Accessing the global variable.
console.log(message);

// Calling the function.
scopeDemo();

// The global variable is not changed by the local variable.
console.log(message);

// Accessing the variable created without declaration.
console.log(accidentalVariable);
