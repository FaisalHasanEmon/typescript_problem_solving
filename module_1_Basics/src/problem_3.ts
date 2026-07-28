{
    type UserName = {
        firstName:string,
        lastName:string
    }

    const getFullName=(obj:UserName):string=>{
        const fullName=obj.firstName+" "+obj.lastName; 
        return fullName;
    }

    const user=getFullName({firstName:"John",lastName:"Doe"});

    console.log(user);
}