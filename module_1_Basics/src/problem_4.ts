{
type User ={
    name:string,
    age:number,
    email?:string
}

const getUserInfo = (user:User):string=>{
    return `Name: ${user.name}, Age: ${user.age}, Email: ${user.email ?? "Not Provided"}`;
}

// const a = getUserInfo({
//   name: "Alice",
//   age: 30,
// });

}