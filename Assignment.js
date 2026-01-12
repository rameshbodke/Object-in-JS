const student = {
  name: "Harshada",
  age: 23,
  grade: "A",
  subject:"Math"
};
console.log(student);

/////////Assignment 1://///////////////

const book = {
  title: "JavaScript Basics",
  author: "John Smith",
  details: {
    pages: 25000000,
    genre: "Programming"
  }
};
console.log(book.details.pages);
console.log(book.details.genre);


/////////////////Assignment 2 ////////////////


const product = {
  name: "Laptop",
  price: 5000,
  stock: 15
};

for (let key in product) {
  console.log(key + " : " + product[key]);
}



///////////////////Assignment 3: /////////////////////


const person1 = {
  name: "Amit",
  age: 25
};

const person2 = {
  name: "Rohit",
  age: 25
};

// Compare name
if (person1.name === person2.name) {
  console.log("Names are same");
} else {
  console.log("Names are different");
}

// Compare age
if (person1.age === person2.age) {
  console.log("Age is same");
} else {
  console.log("Age is different");
}


/////////////////////Assignment 5:////////////////////////

