let fault = "Transformer";
let customers = 100;
let hospital = true;
let backup = true;
let technician = false;

if (hospital == true) {
    console.log("Highest Priority");
}
else {
    console.log("Affected Customers:", customers);
}

if (backup == true) {
    console.log("Temporary Power Supply");
}

if (technician == false) {
    console.log("Create Maintenance Request");
}
else {
    switch (fault) {
        case "Transformer":
            console.log("Send Specialist Technician");
            break;

        case "Cable":
            console.log("Send Cable Repair Team");
            break;

        case "Meter":
            console.log("Send Meter Technician");
            break;

        default:
            console.log("Invalid Fault Type");
    }
}