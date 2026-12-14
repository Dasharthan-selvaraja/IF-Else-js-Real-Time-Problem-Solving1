let signal = "Red";
let emergency = false;
let pedestrian = false;
let police = false;

if (police == true) {
    console.log("Follow Traffic Police Instruction");
}
else if (emergency == true) {
    console.log("Emergency Vehicle Priority");
}
else if (pedestrian == true) {
    console.log("Vehicles Must Stop");
}
else {

    switch (signal) {
        case "Red":
            console.log("Stop");
            break;

        case "Yellow":
            console.log("Prepare to Stop");
            break;

        case "Green":
            console.log("Move");
            break;

        default:
            console.log("Invalid Signal");
    }

}