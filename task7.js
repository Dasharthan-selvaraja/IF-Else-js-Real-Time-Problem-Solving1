let membership = true;
let type = "Premium";
let borrowedBooks = 3;
let overdueBooks = false;
let bookAvailable = true;
let limit = 0;

switch (type) {
    case "Basic":
        limit = 2;
        break;

    case "Premium":
        limit = 5;
        break;

    case "Gold":
        limit = 10;
        break;

    default:
        console.log("Invalid Membership");
}

if (membership == true && limit > 0) {

    if (borrowedBooks < limit && overdueBooks == false && bookAvailable == true) {
        console.log("Book Issued Successfully");
    }
    else {
        console.log("Book Cannot Be Issued");
    }

}
else {
    console.log("Invalid Membership");
}