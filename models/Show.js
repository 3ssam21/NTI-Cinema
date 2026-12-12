import { Movie } from "./Movie.js";

export class Show{
    constructor(Movie, hour, rows = 4, cols = 6){
        this.Movie = Movie;
        this.hour = hour;
        this.rows = rows;
        this.cols = cols;
        this.booked = new Set();
    }

    label(){
        return `${this.Movie.name} @ ${hour}:00`
    }

    isValid(code){
        if (code[0] > 4 || code[1] > 6){
            return false;
        }
        return this;
    }

    isFree(code){
        return this.isValid(code).booked.has(code);
    }

    // Start here
    isVip(code){

    }

    freeCount(){

    }

    seatMap(){

    }
}