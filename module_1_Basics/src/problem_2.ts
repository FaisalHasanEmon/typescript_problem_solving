const sumPositiveNumbers = (numbers:number[]): number=>{
const sum = numbers.reduce((acc,num)=> num > 0 ? acc+num : acc , 0);
return sum;
}

