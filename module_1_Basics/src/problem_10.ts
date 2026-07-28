{
    const printLength = <T extends {length:number}>(value:T):string =>{
        return `Length: ${value.length}`;
    }

    const a = printLength("Hello");
    console.log(a);

    const b = printLength([1, 2, 3]);
    console.log(b);            

    const c = printLength(["A", "B"]);
    console.log(c);

}