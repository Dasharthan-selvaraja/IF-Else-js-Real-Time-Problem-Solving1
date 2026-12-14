// let admission = true;
// let location = true;
// let route = true;
// let seat = true;
// let payment = true;
// let pickupPoint = true;

// if (admission == true && location == true && route == true && seat == true && payment == true && pickupPoint == true) {

//     console.log("Transport Registration Confirmed");

// }
// else {
//     console.log("Transport Registration Failed");
// }


let admissionActive = true;
let serviceArea = true;
let routeAvailable = true;
let seatAvailable = true;
let feePaid = true;
let pickupAssigned = true;

if (admissionActive == true) {

    if (serviceArea == true) {

        if (routeAvailable == true) {

            if (seatAvailable == true) {

                if (feePaid == true) {

                    if (pickupAssigned == true) {
                        console.log("Transport Registration Confirmed");
                    }
                    else {
                        console.log("Pickup Point Not Assigned");
                    }

                }
                else {
                    console.log("Monthly Fee Not Paid");
                }

            }
            else {
                console.log("Bus Seat Not Available");
            }

        }
        else {
            console.log("Selected Route Not Available");
        }

    }
    else {
        console.log("Pickup Location Outside Service Area");
    }

}
else {
    console.log("School Admission Not Active");
}
