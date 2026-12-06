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
