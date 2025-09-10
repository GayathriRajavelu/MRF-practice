// 1. [mangoe, orange, apple] add the word S to end of each string


const arr=["mango","orange","apple"];
function add(a)
{
  return a+"s";
  }
  const result=arr.map(add)
  console.log(result);



  //Normal function method 2:- 

const arr2 = ["mango","orange","apple"]
const result2 = arr2.map(function add1(a1){
    return a1 +"s";
})
console.log(result2);

//Anonymous function method 3:-

const arr3 = ["mango","orange","apple"]
const result3 = arr3.map(function(a3){
      return a3 +"s";
})
console.log(result3);

//Arrow function method 4:-

const arr4 = ["mango","orange","apple"]
const result4 = arr4.map((a4)=>{
      return a4 +"s";
})
console.log(result4);
//Arrow function method 5:-

const arr5 = ["mango","orange","apple"]
const result5 = arr5.map((a5)=>a5+"s")
console.log(result5);


//[10,11,12,89,35,156,199,25,32,87] Find the numbers which are greater than 80 from given array

const arr21 = [10,11,12,89,35,156,199,25,32,87]
const result21 = arr21.filter((a21)=>a21>80)
console.log(result21);

//Normal function method 2:-

const arr22 = [10,11,12,89,35,156,199,25,32,87]
const result22 = arr22.filter(function add22(a22){
    return a22 >80;
})
console.log(result22);

//Anonymous function method 3:-

const arr23 = [10,11,12,89,35,156,199,25,32,87]
const result23 = arr23.filter(function(a23){
      return a23 > 80;
})
console.log(result23);

//Arrow function method 4:-

const arr24 = [10,11,12,89,35,156,199,25,32,87]
const result24 = arr24.filter((a24)=>{
      return a24 > 80;
})
console.log(result24);



/*
//[10,12,15,16,8,11] Find the largest/ greates number in an array
const arr11 = [10,12,15,16,8,11]
const result11 = arr11.reduce((sum,i)=>{
     return sumi

},0)
console.log(result11);
*/