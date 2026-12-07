/*The method such as push(), splice(), sort(), reverse() are called Mutating methods
because they change the original array while method like slice(), concat(), map(), filter() 
they don't change anything about original array they instead return a new array in which the original one stay the same
and any changes to be done on another one cannot affect the original one.*/

//Function that remove any product which is out of stock
function getInStock(list) {
  return list.filter((data) => data.stock > 0);
}
//Function that return a product where stock ranges from 0 to threshold
function getLowStock(list, threshold = 5) {
  let stock = list.filter((data) => data.stock > 0 && data.stock <= threshold);
  return stock;
}
//Function that return a product using id
function findById(list, id) {
  let result = list.filter((data) => data.id === id);
  return result.length > 0 ? result[0] : null;
}
//Function to getNames of products
function getNames(list) {
  return list.map((data) => data.name);
}
//Function to get total value of their stock
function totalInventoryValue(list) {
  return list.reduce((total, data) => {
    return total + data.price * data.stock;
  }, 0);
}
//Function to group product by their Category
function groupByCategory(list) {
  let groups = {};

  list.forEach((data) => {
    if (!groups[data.category]) {
      groups[data.category] = [];
    }

    groups[data.category].push(data);
  });

  return groups;
}
//Function  to return a sorted array of unique
function allTags(list) {
  let uniqueTags = [];
  for (let product of list) {
    for (let tag of product.tags) {
      if (uniqueTags.indexOf(tag) === -1) {
        uniqueTags.push(tag);
      }
    }
  }
  return uniqueTags.sort();
}
//Function to Sort product by Price
function sortByPrice(list, direction) {
  let sorted = list.slice();
  sorted.sort((a, b) => {
    if (direction === "desc") {
      return b.price - a.price;
    }
    return a.price - b.price;
  });
  return sorted;
}
//Function to use search using name or any tag
function search(list, query) {
  let results = [];
  for (let product of list) {
    if (
      product.tags.includes(query.toLowerCase()) ||
      product.name.toLowerCase().includes(query.toLowerCase())
    ) {
      result.push(product);
    }
  }
  return results;
}
//Function to Search for category
function hasCategory(list, category) {
  return list.some(
    (data) => data.category.toLowerCase() === category.toLowerCase(),
  );
}
//Function to display all affordable product basing omn maximum price
function allAffordable(list, maxPrice) {
  return list.every((data) => data.price <= maxPrice);
}
//Function to return cheapest product
function cheapest(list) {
  if (list.length === 0) return null;

  let prices = list.map((data) => data.price);

  let lowestPrice = Math.min(...prices);

  return list.find((data) => data.price === lowestPrice);
}
//Function to return most Expensive product
function mostExpensive(list) {
  if (list.length === 0) return null;

  let prices = list.map((data) => data.price);

  let highestPrice = Math.max(...prices);

  return list.find((data) => data.price === highestPrice);
}
//Function to return a copy of the list with that product's stock increased and it's original remain untouched
function restock(list, id, qty) {
  return list.map((data) => {
    if (data.id === id) {
      return { ...data, stock: data.stock + qty };
    }

    return data;
  });
}
//Function to remove a product from a copied array
function removeProduct(list, id) {
  let newList = list.slice();

  let index = newList.findIndex((data) => data.id === id);

  if (index !== -1) {
    newList.splice(index, 1);
  }

  return newList;
}
//Function to add product to the usual product
function addProduct(list, product) {
  return list.concat(product);
}
//Sorting Element using Bubblesort algorithm
function bubbleSortByStock(list) {
  let sorted = list.slice();

  for (let i = 0; i < sorted.length - 1; i++) {
    for (let j = 0; j < sorted.length - 1 - i; j++) {
      if (sorted[j].stock > sorted[j + 1].stock) {
        let temp = sorted[j];

        sorted[j] = sorted[j + 1];

        sorted[j + 1] = temp;
      }
    }
  }

  return sorted;
}
