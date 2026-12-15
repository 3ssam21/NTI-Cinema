import { seatCode } from "../utils/format.js";
import { Movie } from "./Movie.js";

const r = "ABCDEFGHIJ"
const c = "123456789"

export class Show{
    constructor(Movie, hour, rows = 4, cols = 6){
        this.Movie = Movie;
        this.hour = hour;
        this.rows = rows;
        this.cols = cols;
        this.row = r.slice(0, rows);    // "ABCD"
        this.col = c.slice(0, cols);    // "123456"
        this.booked = new Set();
    }

    label(){
        return `${this.Movie.name} @ ${this.hour}:00`
    }

    isValid(code){
        if (this.row.includes(code[0]) && code[1] <= this.cols){
            return true;
        }
        return false;
    }

    isFree(code){
        //const free = this.isValid(code).booked.has(code);
        if (this.isValid(code)){
            return (!this.booked.has(code));
        }
        return false;
    }

    // Start here
    isVip(code){
        if(this.isValid(code)){
            if (code[0] === this.row[this.rows-1]){
            return true;
            }
        }
        return false
    }

    freeCount(){
        return (this.rows*this.cols) - this.booked.size;
    }
    //L5
    findSeats(n){
        let code = ""
        let consecutive = false;
        let arr = []
        for(let x = 1; x <= this.rows; x++){
            arr.length = 0;
            for(let y = 1; y <= this.cols; y++){
                code = seatCode(x-1, y-1)
                if(this.isFree(code)){
                    arr.push(code);
                    consecutive = true;
                }else{
                    consecutive = false;
                    arr.length = 0;
                }
                if (arr.length === n && consecutive === true){
                //return `[${arr.join()}]`;
                return arr;
                }
            }
        }
        //return `[${arr.join()}]`;
        return arr;
    }

    seatMap(){
        // Head Row   1 2 3 4
        let headRow = " "
        let lineRow = ""
        //let code = ""
        for(let i = 1; i <= this.cols; i++){
            headRow += "  "+i;
        }
        console.log(headRow);

        for(let x = 1; x <= this.rows; x++){
            lineRow = this.row[x-1]+" ";
            for(let y = 1; y <= this.cols; y++){
                //code = r[x-1]+c[y-1]; //seatCode(this.row[x-1], this.col[y-1])
                if(this.booked.has(seatCode(x-1, y-1))){
                    lineRow += "[X]" 
                }else if(this.isVip(seatCode(x-1, y-1))){
                    lineRow += "[V]" 
                }else{
                    lineRow += "[ ]" 
                }
            }
            console.log(lineRow);
        }

        return this.label();
    }
}