// find max
function findMax(arr){

    // return Math.max(...arr)

    const des=arr.sort((a,b)=>
        b-a
    
)
return des[0]
}
const numArray=[4,5,6,70,4]
const largeNumber=findMax(numArray)
console.log('large number is : ',largeNumber)


// countWords
function countWords(stringName){
 return stringName.trim().split(/\s+/).length

}
const Name='Md.Shimul Mia'
console.log(countWords(Name))

// different two arguments
function calculateDifference(num1,num2){
 return num1-num2
}
console.log(calculateDifference(5,7))

// evenNumber of Array
function filterEvenNumbers(arr){
    const even=arr.filter((item)=>(
    item%2==0
    )
    )
    return even
}
console.log(filterEvenNumbers([4,6,7,4,5,6,7]))

// sortDescedin
function sortArrayDescending(arr){
 const desc=arr.sort((a,b)=>b-a)
 return desc
}
console.log(sortArrayDescending([8,5,45,45,6,4]))

// leapYear
function isLeapYear(year){
    if(year%400==0 || year%4==0 && year%100!=0){
        return true
    }
    else{
        return false
    }
}
console.log(isLeapYear(1900

))

//reverse string
function reverseString(str){
 return str.split('').reverse().join('')
}
console.log(reverseString("lumihs"))

// sumArray
function sumArray(arr){
 let sum=0
 arr.forEach(element => {
     sum+=element
 });
 return sum
}
console.log(sumArray([5,6,7,8,9]))