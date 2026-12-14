let crop = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = false;
let lowDemand = false;
let price = 0;
let total = 0;

switch (crop) {
    case "Rice":
        price = 100;
        break;
    case "Corn":
        price = 80;
        break;
    case "Vegetables":
        price = 60;
        break;
    default:
        console.log("Invalid Crop");
}

total = price * quantity;

if (grade == "A") {
    total = total + (total * 20 / 100);
}
else if (grade == "C") {
    total = total - (total * 20 / 100);
}

if (highMoisture == true || lowDemand == true) {
    total = total - (total * 10 / 100);
}

console.log("Final Amount: Rs.", total);
