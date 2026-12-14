let people = 4;
let tableAvailable = true;
let validTime = true;

if (tableAvailable == true && validTime == true) {

    if (people <= 2) {
        console.log("Small Table");
    }

    else if (people <= 5) {
        console.log("Medium Table");
    }

    else if (people <= 10) {
        console.log("Large Table");
    }

    else {
        console.log("Group Reservation");
    }

    console.log("Reservation Successful");

}


else if (tableAvailable == false) {
    console.log("Table Not Available");
}

else {
    console.log("Outside Working Hours");
}