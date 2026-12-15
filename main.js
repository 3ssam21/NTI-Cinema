import{duration, repeat, seatCode, title, repeatLoop} from "./utils/format.js"
import { ticketPrice } from "./utils/pricing.js";
import { Movie } from "./models/Movie.js";
import { Show } from "./models/Show.js";
import { Booking } from "./models/Booking.js";
import { Cinema } from "./Cinema.js";
//L1
console.log(repeat("ab", 3));
console.log(repeatLoop("ab",3));    //Bonus
console.log(seatCode(3,1));
console.log(duration(155), duration(35));
console.log(duration(120));
console.log(title("Revenue"));


//L2
const doomsday = new Movie("DoomsDay", 160, 150);
const show =  new Show(doomsday, 20, 3, 4)  //ABC-1234
console.log(`${doomsday}`);

console.log(ticketPrice(doomsday.base, "senior", 21));      //Bonus
console.log(ticketPrice(doomsday.base, "student", 21, true));
console.log(ticketPrice(30, "child", 10));

//L3
console.log("----------------------------------------------");
show.booked.add("A2");
show.booked.add("C4");
console.log(show.isValid("C3"), show.isValid("D1"));
console.log(show.isFree("A2"), show.isVip("C1"));
console.log(show.freeCount());
console.log(`[${show.findSeats(3).join()}]`);
console.log(show.seatMap());    //Bonus VIP included

//L4
console.log("----------------------------------------------");
const dune = new Movie("Dune", 155, 120);
const b1 = new Booking(new Show(dune, 20), ["A1","D1"], ["adult", "child"]);
const b2 = new Booking(new Show(dune, 13), ["B1"], ["student"]);

console.log(b1.prices(), b1.total());
console.log(`${b1}`);
console.log(`${b2}`);
console.log(Booking.count);
console.log(b1.cheapest());     //Bonus

//L5
console.log("----------------------------------------------");
const show2 = new Show(dune, 20, 2, 5);
const cinema =  new Cinema("NTI").addShow(show2);
console.log(cinema.book(show2, ["A2"], ["adult"]));
console.log(cinema.book(show2, ["A2"], ["adult"]));
console.log(cinema.book(show2, ["A9"], ["adult"]));
console.log(show2.isValid("A9"));
console.log(cinema.book(show2, ["A1", "A1"], ["adult", "adult"]));
console.log(cinema.book(show2, ["A1"], []));
console.log(show2.seatMap());
console.log(show2.findSeats(3));
console.log(cinema.bookTogether(show2, ["child", "child", "child"]));
console.log(show2.seatMap());
console.log(cinema.bookTogether(show2, ["adult", "adult"]));
console.log(show2.seatMap());
console.log(cinema.bookTogether(show2, ["adult", "adult", "adult"]));
console.log(show2.seatMap());
console.log(cinema.bookTogether(show2, ["adult", "adult"]));
console.log(show2.seatMap());
console.log();