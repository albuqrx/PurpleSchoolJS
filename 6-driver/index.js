const isDrink = false;
const hasLicence = true;
const age = 18;

function canDrive(isDrink, hasLicence, age) {
    if (!isDrink && hasLicence && (age >= 18)) {
        return "Может!";
    } else {
        return "Не может!";
    }
}

console.log(canDrive(isDrink, hasLicence, age));