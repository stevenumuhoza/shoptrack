// Task 1:

var shopName = "ShopTrack";
var openingYear = 2024;
var isOpen = true;
var manager = null;
var nextPromo;
var categoriesCount = 3;

console.log(typeof shopName);
console.log(typeof openingYear);
console.log(typeof isOpen);
console.log(typeof manager);
console.log(typeof nextPromo);
console.log(typeof categoriesCount);

// Task 2:
function toNumber(value) {
  //   if (Number.isNaN(Number(value))) {
  //     return 0;
  //   }
  //   return Number(value);

  return Number.isNaN(Number(value)) ? 0 : Number(value);
}
console.log(toNumber("15000"));
console.log(toNumber("15,000"));
console.log(toNumber(""));
console.log(toNumber(null));
console.log(toNumber("abc"));
console.log(toNumber(true));

// Task 3:
function isEmpty(value) {
  return value === "" ||
    value === null ||
    value === undefined ||
    value === 0 ||
    Number.isNaN(value) ||
    (Array.isArray(value) && value.length === 0)
    ? true
    : false;
}
console.log(isEmpty(""));
console.log(isEmpty(" "));
console.log(isEmpty(null));
console.log(isEmpty(undefined));
console.log(isEmpty(0));
console.log(isEmpty("0"));
console.log(isEmpty(NaN));
console.log(isEmpty([]));
console.log(isEmpty([1, 2]));
console.log(isEmpty("Mpano"));
console.log(isEmpty(4));
console.log(isEmpty({}));

// Task 4:
function explainComparisons() {
  console.log(0 == ""); // true: the loose equality operator (==) compares values but may convert their types before comparing as here converts empty string "" into the number 0
  console.log(0 === ""); //false: the strict equality operator (===) checks both the value and the data type without converting them and here 0 is number and "" is string. It logs false because they are different data types.
  console.log(null == undefined); // true: when using ==, null and undefined are considered equal to each other.
  console.log(null === undefined); // false: strict equality checks the types too and null represents an intentional absence of value but undefined represents a value that hasn't been assigned so they are different types.
  console.log("5" * "2"); // 10 because the multiplication operator * expects numbers so JS converts both strings into numbers.
  console.log("5" + 2); // "52": the + operator can perform addition or string concatenation so when one operand is a string, JavaScript converts the other operand into a string and joins them.
  console.log(typeof null); // "object"
  console.log(NaN == NaN); // false: NaN is not equal to any NaN value including itself.
  console.log(1 < 2 < 3); // true: JavaScript evaluates comparisons from left to right. First, 1 < 2 return true and JavaScript converts true into 1 because the next operator is < so becomes 1 < 3 and it returns true as final result.
  console.log(3 > 2 > 1); // false
}

explainComparisons();

// Task 5:

function hoistingDemo() {
  // Function declaration
  greet(); // Works because function declarations are fully hoisted (available before their definition).

  function greet() {
    console.log("Hello from a function declaration!");
  }

  // Function expression
  sayHello(); // Throws an error (ReferenceError) because the variable is hoisted but stays in the Temporal Dead Zone (TDZ) until initialized.

  const sayHello = function () {
    console.log("Hello from a function expression!");
  };
}

hoistingDemo();
