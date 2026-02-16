// VARIABLE DECLARATIONS
const hotdogs = 5.25;
const fries = 3.75;
const drinks = 2.50;
const special = 10.00;
const discount = .9;
const tax = 0.0625;

// FUNCTION DECLARATIONS
function menu()
{
    alert(
    "JOE'S MENU\n" +
    "\u2022 Hotdogs: $" + hotdogs +
    "\n\u2022 Fries: $" + fries +
    "\n\u2022 drinks: $" + drinks +
    "\n\nSPECIALS\n \u2022 1 hotdog, 1 fry, and a drink: $10\n" +
    "\u2022 10% off orders of $30 or more!"
    );
}

function showMoney(floatNum) 
{
    if (Number.isInteger(floatNum)) {
        str = floatNum.toString() + ".00";
        return str;
    } else {
        const dec = floatNum.toString().split('.')[1].length;
        if (dec == 1) {
            str = floatNum.toString() + "0";
            return str;
        } else {
            roun = Math.round(floatNum * 100) / 100;
            return roun.toString();
        }
    }
}

// MENU ALERT AND ORDER PROMPT
menu();

const numDogs = prompt("How many hotdogs would you like?");
const numFries = prompt("How many fries would you like?");
const numSoda = prompt("How many drinks would you like?");

//DISPLAYING VARIABLES
if (numDogs == "") {numDogs = 0}
if (numFries == "") {numFries = 0}
if (numSoda == "") {numSoda = 0}

document.getElementById('hotdog-qty').innerHTML = `${numDogs}`;
document.getElementById('hotdog-price').innerHTML = `$${hotdogs}`;
const dogTotal = showMoney(numDogs*hotdogs);
document.getElementById('hotdog-total').innerHTML = `$${dogTotal}`;

document.getElementById('fries-qty').innerHTML = `${numFries}`;
document.getElementById('fries-price').innerHTML = `$${fries}`;
const friesTotal = showMoney(numFries*fries);
document.getElementById('fries-total').innerHTML = `$${friesTotal}`;

document.getElementById('drink-qty').innerHTML = `${numSoda}`;
document.getElementById('drink-price').innerHTML = `$${drinks}`;
const drinkTotal = showMoney(numSoda*drinks);
document.getElementById('drink-total').innerHTML = `$${drinkTotal}`;

let subtotal = parseFloat(dogTotal) + parseFloat(friesTotal) + parseFloat(drinkTotal);

if (numDogs == 1 && numFries == 1 && numSoda == 1) {
    subtotal = special;
    document.getElementById('discount').innerHTML = `$0.00`;
} else if (subtotal >= 30) {
    let dis = subtotal * .1;
    document.getElementById('discount').innerHTML = `$${showMoney(dis)}`;
    subtotal = subtotal * discount;
} else {
    document.getElementById('discount').innerHTML = `$0.00`;
}
document.getElementById('subtotal').innerHTML = `$${showMoney(subtotal)}`;
document.getElementById('taxes').innerHTML = `$${showMoney(subtotal * tax)}`;
document.getElementById('total').innerHTML = `$${showMoney(subtotal + (subtotal*tax))}`;
