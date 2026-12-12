export const VIP_EXTRA = 50;

export function ticketPrice(base, type, hour, vip = false){
    let price = base;
    if(vip === true){
        price += VIP_EXTRA;
    }

    if(type === "child"){
        price *= 0.5;
    }else if(type === "senior"){
        price *= 0.7;
    }else if(type === "student"){
        price *= 0.8;
    }

    if(hour < 15){
        price -= 20;
    }

    return Math.max(Math.round(price), 0)
}       