
let vehicle = "Car";
let engineProblem = true;
let spareParts = true;
let warranty = false;
let cost = 0;

switch (vehicle) {
    case "Car":
        cost = 5000;
        break;

    case "Bike":
        cost = 2000;
        break;

    case "Van":
        cost = 7000;
        break;

    default:
        console.log("Invalid Vehicle");
}

if (vehicle == "Car" || vehicle == "Bike" || vehicle == "Van") {

    if (engineProblem && warranty == false) {
        cost = cost + 3000;
    }

    if (spareParts && warranty == false) {
        cost = cost + 2000;
    }


    console.log (vehicle);
    console.log("Final Service Cost: Rs." + cost);
}