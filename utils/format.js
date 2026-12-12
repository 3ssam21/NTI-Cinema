export function repeat(text, n){
    if (n < 1) {return ""};
    return text + repeat(text, n - 1);
}

export function repeatLoop(text, n){
    let rep = ""
    for(let i = 0; i < n; i++){
        rep += text 
    }
    return rep;
}

export function seatCode(row, col){
    let r = "ABCDEFGHIJ";
    let c = "123456789"
    return r[row]+c[col];
}

export function duration(minutes){
    if(minutes < 60){
        return minutes+"m ";    
    }
    if (minutes%60 === 0){
        return minutes/60 + "h "
    }
    const hours = Math.floor(minutes/60);
    const min = minutes%60;
    return hours+"h "+min+"m "
}

export function title(text){
    return repeat("=",3)+text+repeat("=",3)
}