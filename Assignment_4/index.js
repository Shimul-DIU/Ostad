 
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

function sayHello(props) {
  return props;
}

console.log(sayHello("Hello World!"));

let number = 75;

if (number > 50) {
  console.log("Pass");
} else {
  console.log("Fail");
} 
function removeDuplicate(arr) {
    return arr.filter((value, index) => {
        return arr.indexOf(value) === index;
    });
}

console.log(removeDuplicate([1, 2, 3, 2, 4, 3, 5]));