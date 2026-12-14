let material = "Cement";
let quantityAvailable = true;
let supplier = true;
let certificate = true;
let vehicle = true;
let urgent = true;
let approval = true;
let cost = 0;
let quantity = 100;

switch (material) {
    case "Cement":
        cost = quantity * 2000;
        break;

    case "Steel":
        cost = quantity * 5000;
        break;

    case "Sand":
        cost = quantity * 1000;
        break;

    case "Bricks":
        cost = quantity * 50;
        break;

    default:
        console.log("Invalid Material Type");
}

if (cost > 0) {

    if (quantityAvailable && supplier && certificate && vehicle && approval) {

        if (urgent == true) {
            cost = cost + (cost * 15 / 100);
        }

        console.log("Order Approved");
        console.log("Total Cost: Rs.", cost);
    }
    else {
        console.log("Order Not Approved");
    }
}