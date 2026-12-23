
// Array length is dynamic. if length is fixed then it is tuple
// initialization
let names:string[]=[];
names[0]= "aaa"
names[0]= "bb"
names[0]= "cc"

console.log(names);

// generic array
let empIds:Array<number>=[101, 102, 103];
let data:Array<string|number>=["abc", 102, "sss", 103];

// Object
let myArr_name: number[] = new Array(1,2,3);  

console.log(data);

// for(let i=0; i<data.length; i++)
// {
//     console.log(data[i]);
// }

// for(let i in data)
// {
//     console.log(data[i])
// }

// for(let value of data)
// {
//     console.log(value)
// }

// Tuple - Fixed length and data type array
let user:[number, string, boolean] = [101, "aaa", true]

// for(let i=0; i<user.length; i++)
// {
//     console.log(user[i]);
// }

// Array Methods

let size= user.length;

user.push(111) // add elements

user.pop(); // removes last element
console.log(user)

let aa= user.shift(); // remopve first ele from array
console.log(aa)

user.unshift("111") // add element in begining of array
console.log(user);

user.concat(names) // concat 2 arrays

user.slice(1,3); // remove ele based on index

// toString()

//-----------------------------------
// foreach(), map(), filter(), reduce(), some(), every()

let arr:number[]= [1,2,3,4,5,6];

// foreach() - 

arr.forEach(function(ele, index){
    //console.log(index, ele);
    console.log(`${index}`, `${ele}`);
})

arr.forEach((ele, index)=>{
    console.log(ele, index);
})

// map() - Creates new array with result of operation
// let newArr= arr.map((ele)=>{
//             return ele*2;
//             });

let newArr= arr.map((ele)=> ele*2);
console.log(newArr);

// filter - creates new array like map with the elements that satisfy the condition
newArr= arr.filter((ele)=> ele%2==0)
console.log(newArr);

// reduce() - apply function to array and return single value
let a= arr.reduce((total, ele)=> total+ele) // total default vallue is 0
console.log(a);

// some() - chekc if atlease one element satisfy the function. returns true/false
let hasNeg= arr.some((ele)=> ele<0)
console.log(hasNeg);

// every() - check if all the elements are satisfying the condition or not. returns true/false
let allEven= arr.every((ele)=>ele%2)
console.log(allEven);
