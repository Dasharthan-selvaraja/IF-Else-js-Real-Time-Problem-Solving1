let stock = true;
let quality = true;
let packaging = true;
let addressVerified = true;
let fragile = true;
let specialPackaging = true;

if (stock == true && quality == true && packaging == true && addressVerified == true) {

    if (fragile == true && specialPackaging == false) {
        console.log("Special Packaging Required");
    }
    else {
        console.log("Product Dispatch Confirmed");
    }

}
else {
    console.log("Product Dispatch Failed");
}