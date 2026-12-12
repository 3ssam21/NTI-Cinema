import{duration, repeat, seatCode, title, repeatLoop} from "./utils/format.js"
import { ticketPrice } from "./utils/pricing.js";
import { Movie } from "./models/Movie.js";

//L1
console.log(repeat("ab", 3));
console.log(repeatLoop("ab",3));
console.log(seatCode(3,1));
console.log(duration(155), duration(35));
console.log(duration(120));
console.log(title("Revenue"));


//L2
const doomsday = new Movie("DoomsDay", 160, 150);
console.log(`${doomsday}`);

console.log(ticketPrice(doomsday.base, "senior", 21));
console.log(ticketPrice(doomsday.base, "student", 21, true));
console.log(ticketPrice(30, "child", 10));
