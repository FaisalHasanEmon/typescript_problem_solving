{
interface User {
    id:number,
    name:string,
    age:number
}
const getProperty=<T extends object, K extends keyof T>(obj:T, key:K):T[K]=>{
    return obj[key];
}


const user:User={
    id:1,
    name:"John Doe",
    age:30
}

const userId = getProperty(user, "id");
const userName = getProperty(user, "name");
const userAge = getProperty(user, "age");
console.log(`User ID: ${userId}`);
}