import { duration } from "../utils/format.js";



export class Movie{
    constructor(name, minutes, base){
        this.name = name;
        this.minutes = minutes;
        this.base = base;
    }

    toString(){
        return `${this.name}(${duration(this.minutes)} . ${this.base})`
    }   
}