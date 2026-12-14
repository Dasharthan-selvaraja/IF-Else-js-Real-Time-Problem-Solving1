let ticket = true;
let passport = true;
let flight = "International";
let weight = 35;
let prohibited = false;
let deadline = true;
let limit = 0;
let extraCharge = 0;

switch (flight) {
    case "Domestic":
        limit = 20;
        break;

    case "International":
        limit = 30;
        break;

    default:
        console.log("Invalid Flight");
}

if (ticket == true && passport == true && prohibited == false && deadline == true && limit > 0) {

    if (weight > limit) {
        extraCharge = (weight - limit) * 1000;
    }

    console.log("Baggage Check-in Successful");
    console.log("Extra Charge: Rs.", extraCharge);

}
else {
    console.log("Baggage Check-in Failed");
}