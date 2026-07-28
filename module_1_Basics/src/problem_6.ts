const double = (value : number|string): number|string=>{
    if(typeof value ==="number"){
        return value*2;
    }
    else{
        return value + value;
    }
}
