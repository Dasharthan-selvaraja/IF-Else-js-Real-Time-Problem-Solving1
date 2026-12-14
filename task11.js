// let age = 25;
// let degree = true;
// let experience = 3;
// let technicalScore = 80;
// let communicationScore = 70;
// let interview = true;
// let hrApproval = true;

// if (age >= 21 && age <= 35) {

//     if (degree == true) {
//         if (experience >= 2) {
//             if (technicalScore >= 70) {
//                 if (communicationScore >= 60) {
//                     if (interview == true) {
//                         if (hrApproval == true) {
//                             console.log("Candidate Selected");
//                         }
//                         else {
//                             console.log("Rejected: HR Approval Failed");
//                         }
//                     }
//                     else {
//                         console.log("Rejected: Interview Not Completed");
//                     }
//                 }
//                 else {
//                     console.log("Rejected: Low Communication Score");
//                 }
//             }
//             else {
//                 console.log("Rejected: Low Technical Score");
//             }
//         }
//         else {
//             console.log("Rejected: Insufficient Experience");
//         }
//     }
//     else {
//         console.log("Rejected: Degree Not Completed");
//     }
// }
// else {
//     console.log("Rejected: Age Not Eligible");
// }

let age = 25;
let degree = true;
let experience = 3;
let technicalScore = 80;
let communicationScore = 70;
let interview = true;
let hrApproval = true;

if (age >= 21 && age <= 35 && degree == true && experience >= 2 && technicalScore >= 70 && communicationScore >= 60 && interview == true && hrApproval == true) {

    console.log("Candidate Selected");

}
else {
    console.log("Candidate Rejected");
}