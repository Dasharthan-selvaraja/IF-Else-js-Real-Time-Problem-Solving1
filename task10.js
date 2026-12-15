    let inStock = true;
    let passedQuality = true;
    let isPacked = true;
    let isAddressVerified = true;
    let isFragile = true;
    let hasSpecialPacking = true;

    if (inStock) {
        if (passedQuality) {
            if (isPacked) {
                if (isFragile && !hasSpecialPacking) {
                    console.log("Dispatch On Hold: Fragile product needs special packaging.");
                } else if (!isAddressVerified) {
                    console.log("Dispatch On Hold: Delivery address not verified.");
                } else {
                    console.log("Dispatch Confirmed.");
                }
            } else {
                console.log("Dispatch On Hold: Packaging not completed.");
            }
        } else {
            console.log("Dispatch Rejected: Product failed quality inspection.");
        }
    } else {
        console.log("Dispatch Failed: Product is out of stock.");
    }