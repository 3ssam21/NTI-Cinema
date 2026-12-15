import { Show } from "./models/Show.js";
import { Booking } from "./models/Booking.js";

export class Cinema{
    constructor(name){
        this.name = name;
        this.shows = [];
        this.bookings = []
    }


    addShow(Show){
        this.shows.push(Show);
        return this;
    }

    book(Show, seats, types){
        if (seats.length > 6){
            return "Error: Can't book more than 6 seats at a time!!"   //Bonus
        }
        if(seats.length != types.length){
            return "Error: Counts differ"
        }else if(new Set(seats).size != seats.length){
            return "Error: Same Seat Twice"
        }
        for (const seat of seats) {
            if (!Show.isValid(seat)) {
                return "Error: Seat does not exist"; 
            }
        }
        for (const seat of seats) {
            if (!Show.isFree(seat)){
                return "Error: Seat is Taken" 
            } 
        }


        //Wrong Implementaion
        // seats.forEach(seat => {
        //     if (!Show.isValid(seat)){
        //         return  "Error: Seat does not exist" 
        //     }          
        // });
        // seats.forEach(seat =>{
        //     if(!Show.isFree(seat)){
        //         return "Error: Seat is Taken"
        //     }
        // })


        seats.forEach(seat => {
            Show.booked.add(seat);
        });
        
        const booking = new Booking(Show, seats, types)
        return `${booking}`;
    }


    bookTogether(Show, types){
        let seats = Show.findSeats(types.length)
        if(seats.length != types.length){
            return `Error: No ${types.length} seats together`;
        }
        return this.book(Show, seats, types)
    }

}