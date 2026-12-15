import { Show } from "./Show.js";
import { ticketPrice } from "../utils/pricing.js";

export class Booking{
    static count = 0;
    constructor(Show , seats, types){
        this.id = ++Booking.count;
        this.Show = Show;
        this.seats = seats;
        this.types = types
    }

    prices(){
        return this.seats.map((s)=> ticketPrice(this.Show.Movie.base, this.types[this.seats.indexOf(s)], this.Show.hour, this.Show.isVip(s)));
    }

    total(){
        return this.prices().reduce((sum, price)=>{
            return sum + price;
        }, 0);
    }

    //Bonus
    cheapest(){
        const price = this.prices()
        return price.reduce((lowest, current)=>{
            if (current < lowest){
                lowest = current;
            }
            return lowest;
        }, price[0])
    }

    toString(){
        return `#${this.id} ${this.Show.Movie.name} @ ${this.Show.hour}:00 ${this.seats.join()} = ${this.total()}`
    }



}