let active = true;
let correctPIN = 1234;
let enteredPIN = 1234;
let amount = 60000;
let correctOTP = 5678;
let enteredOTP = 5678;
let balance = 100000;
let dailyLimit = 100000;
let todayTransaction = 20000;

if (active == true && enteredPIN == correctPIN) {

    if (amount > 50000 && enteredOTP != correctOTP) {
        console.log("Incorrect OTP");
    }
    else if (amount <= balance && (todayTransaction + amount) <= dailyLimit) {
        console.log("Transaction Successful");
        console.log("Transaction Amount: Rs.", amount);
    }
    else if (amount > balance) {
        console.log("Insufficient Balance");
    }
    else {
        console.log("Daily Transaction Limit Exceeded");
    }

}
else if (active == false) {
    console.log("Wallet Not Active");
}
else {
    console.log("Incorrect PIN");
}