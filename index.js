//importing commonjs module

// const generateRandomnumbers = require('./utils')

//  console.log(`Random number: ${generateRandomnumbers()}`)

   //var is only function scoped
// {
//    var name ='kelvin'
// }
// console.log(name)

// let is block scoped  and cannot be accessed outside the block
{
    let name = "Kelvin"
}
// console.log('My name is ',name)






// function test(){
//     var name1 = 'kevin'
// }
// console.log(name1)



// //used when declaring constant variables , and cannot redeclare the variable it throws an Typerror
// // const name = 'kelvin'
// // console.log(name)



// //old way of defining  functions 

var add = function(a, b) {
  return a + b;
};

console.log('value:',add(2,3))

// //ES2015
let add1 = (a,b)=> a+b

console.log('total value is ',add(1,2))


// // string concatenation in ES5
// var name = "Kelvin";
// var msg = "Hello, my name is " + name + ".";

// console.log(msg)


// let name1 = 'Kelvin'
// let message = `Hello my is ${name1} .`

// console.log(message)



//ES5
function Person(name) {
  this.name = name;
}
Person.prototype.sayHello = function() {
  console.log("Hello, I'm " + this.name);
};
var p = new Person("Kelvin");
p.sayHello();


//ES2015
class Person {
  constructor(name) {
    this.name = name;
  }
  sayHello() {
    console.log(`Hello, I'm ${this.name}`);
  }
}
const p = new Person("Kelvin");
p.sayHello();
