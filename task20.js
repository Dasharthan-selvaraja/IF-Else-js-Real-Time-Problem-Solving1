let verified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let minimumBudget = 30000;
let escrow = true;

if (verified == true) {
    if (skillsMatch == true) {
        if (rating >= 4.0) {
            if (activeProjects < 3) {
                if (projectBudget >= minimumBudget) {
                    if (escrow == true) {
                        console.log("Project Assignment Approved");
                    }
                    else {
                        console.log("Client Payment Not Deposited");
                    }
                }
                else {
                    console.log("Project Budget Too Low");
                }
            }
            else {
                console.log("Maximum Active Projects Reached");
            }
        }
        else {
            console.log("Rating Below 4.0");
        }
    }
    else {
        console.log("Skills Do Not Match");
    }
}
else {
    console.log("Freelancer Account Not Verified");
}





// let verified = true;
// let skillsMatch = true;
// let rating = 4.5;
// let activeProjects = 2;
// let projectBudget = 50000;
// let minimumBudget = 30000;
// let escrow = true;

// if (verified == true && skillsMatch == true && rating >= 4.0) {

//     if (activeProjects < 3 && projectBudget >= minimumBudget && escrow == true) {
//         console.log("Project Assignment Approved");
//     }
//     else {
//         console.log("Project Assignment Not Approved");
//     }

// }
// else {
//     console.log("Freelancer Not Eligible");
// }