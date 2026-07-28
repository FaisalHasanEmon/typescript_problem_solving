{
    const getFirstElement = <T>(arr:T[]):T|undefined=>{
      
        return arr[0];
        
    }

    const a = getFirstElement([1, 2, 3]);
    // 1

    const b = getFirstElement(["A", "B", "C"]);
    // "A"

    const c = getFirstElement([true, false]);
    // true

    console.log(a);
    console.log(b);
    console.log(c);
}