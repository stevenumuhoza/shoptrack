//Function that returns the discount rate we offer
function getDiscountRate(tier) {
  switch (tier) {
    case "gold":
      return 0.1;
    case "silver":
      return 0.05;
    case "bronze":
      return 0;
    default:
      return 0;
  }
}
//Function to check how much we have in stock of our product
function stockLabel(stock) {
  if (stock === 0) {
    return "Out of stock";
  } else if (stock <= 5) {
    return "Low stock";
  } else if (stock <= 20) {
    return "In stock";
  } else {
    return "Plenty";
  }
}
//Function to check how many product with stock
function countInStock(list) {
  let count = 0;
  for (var i = 0; i < list.length; i++) {
    if (list[i].stock > 0) {
      count++;
    }
  }
  return count;
}
// Function to find the first Product to be out of stock
function findFirstOutOfStock(list) {
  let foundProduct = null;

  for (var i = 0; i < list.length; i++) {
    if (list[i].stock === 0) {
      foundProduct = list[i];
      break;
    }
  }
  return foundProduct;
}
//Function to Print names of product except the one of argument given
function printNamesExcept(list, category) {
    for (var i = 0; i < list.length; i++) {

        if (list[i].category===category) {
            continue;
        }

        console.log(list[i].name);
    }
}
//Function to return total of order's quantity

function sumQuantities(order) {
  let total = 0;

  for (var i = 0; i < order.items.length; i++) {
    total += order.items[i].qty;
  }

  return total;
}
//Function to find matching product and find the whole total Price based on quantity

function orderTotal(order, list) {
  let total = 0;

  for (var i = 0; i < order.items.length; i++) {
    for (var j = 0; j < list.length; j++) {
      if (order.items[i].productId === list[j].id) {
        total += list[j].price * order.items[i].qty;
        break;
      }
    }
  }

  return total;
}
//Function to Count down Every stock and alert if it is depleted

function countdownStock(n) {
  while (n > 0) {
    console.log(n);
    n--;
  }

  console.log("Sold out!");
}
//Function that ask a number till you give it out a valid nbr

function askUntilValid() {
  let number;

  do {
    number = Number(prompt("Enter a number between 1 and 10:"));
  } while (isNaN(number) || number < 1 || number > 10);

  return number;
}
//Function to display multiplicationTable(n)

function multiplicationTable(n) {
  for (var i = 1; i <= n; i++) {
    let row = "";

    for (var j = 1; j <= n; j++) {
      row += i * j + "\t";
    }

    console.log(row);
  }
}
