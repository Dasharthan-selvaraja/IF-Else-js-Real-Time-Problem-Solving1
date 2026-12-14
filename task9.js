let plan = "Monthly";
let trainer = true;
let locker = true;
let payment = true;
let activeMembership = true;
let amount = 0;

switch (plan) {
    case "Monthly":
        amount = 3000;
        break;

    case "Quarterly":
        amount = 8000;
        break;

    case "Annual":
        amount = 25000;
        break;

    default:
        console.log("Invalid Membership Plan");
}

if (amount > 0) {

    if (payment == true) {

        if (trainer == true) {
            amount = amount + 5000;
        }

        if (locker == true) {
            amount = amount + 1000;
        }

        if (activeMembership == true) {
            console.log("Membership Renewal");
        }
        else {
            console.log("New Membership");
        }

        console.log("Final Membership Amount: Rs.", amount);
    }
    else {
        console.log("Payment Failed");
    }
}