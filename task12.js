let category = "Gold";
let tickets = 3;
let availableTickets = 10;
let age = 20;
let price = 0;
let total = 0;

switch (category) {
    case "Silver":
        price = 2000;
        break;

    case "Gold":
        price = 5000;
        break;

    case "Platinum":
        price = 10000;
        break;

    case "VIP":
        price = 15000;
        break;

    default:
        console.log("Invalid Category");
}

if (price > 0 && tickets > 0 && tickets <= 5 && tickets <= availableTickets) {

    if (category == "VIP" && age < 18) {
        console.log("Age Must Be 18+");
    }
    else {
        total = price * tickets; 

        if (tickets >= 3) {
            total = total - (total * 5 /  100);
        }

        console.log("Ticket Purchase Successful");
        console.log("Final Amount: Rs.", total);
    }

}
else {
    console.log("Invalid Category or Ticket Quantity");
}