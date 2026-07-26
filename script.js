// -------------------------
// Welcome Message + Save Name
// -------------------------

if (document.getElementById("welcomeMessage")) {

    let username = prompt("Welcome! Please enter your name:");

    if (username === "" || username === null) {

        username = "Guest";

    }


    localStorage.setItem("customerName", username);


    document.getElementById("welcomeMessage").innerHTML =
    "Welcome to Fresh Italian Delights, " + username + "!";

}



// -------------------------
// Auto Fill Customer Name
// -------------------------

let savedName = localStorage.getItem("customerName");


if(savedName){

    let nameFields = document.querySelectorAll("#fullname");


    nameFields.forEach(function(field){

        field.value = savedName;

    });

}




// -------------------------
// Order Form Validation
// Save Order Details
// Redirect Confirmation Page
// -------------------------

let orderForm = document.getElementById("orderForm");


if(orderForm){


orderForm.addEventListener("submit", function(event){


event.preventDefault();



let name = document.getElementById("fullname").value.trim();

let email = document.getElementById("email").value.trim();

let phone = document.getElementById("phone").value.trim();




if(name === "" || email === "" || phone === ""){


alert("Please complete all required fields.");

return;


}



// -------------------------
// PHONE VALIDATION ONLY
// -------------------------

let cleanPhone = phone.replace(/\s+/g, "");


let phonePattern = /^(?:\+254|254|0)(7|1)[0-9]{8}$/;



if(!phonePattern.test(cleanPhone)){


alert("Invalid Kenyan phone number. Use +254712345678 or 0712345678.");

return;


}




let starter = document.getElementById("starter").value;

let mainDish = document.getElementById("mainDish").value;

let vegetarian = document.getElementById("vegetarian").value;

let dessert = document.getElementById("dessert").value;

let drink = document.getElementById("drink").value;

let instructions = document.getElementById("instructions").value;



let payment = document.querySelector('input[name="pay"]:checked');



if(!payment){


alert("Please select a payment method.");

return;


}




// Save Customer Information

localStorage.setItem("customerName", name);

localStorage.setItem("customerEmail", email);

localStorage.setItem("customerPhone", phone);



// Save Order Information

localStorage.setItem("customerStarter", starter);

localStorage.setItem("customerDish", mainDish);

localStorage.setItem("customerVegetarian", vegetarian);

localStorage.setItem("customerDessert", dessert);

localStorage.setItem("customerDrink", drink);

localStorage.setItem("customerInstructions", instructions);

localStorage.setItem("customerPayment", payment.value);




// Generate Order Number

let orderNumber =
"FID-" + Math.floor(Math.random()*90000 + 10000);



localStorage.setItem(
"orderNumber",
orderNumber
);



// Order Date

localStorage.setItem(
"orderDate",
new Date().toLocaleString()
);




// Go To Confirmation

window.location.href = "confirmation.html";



});


}






// -------------------------
// Display Confirmation Receipt
// -------------------------

if(document.getElementById("confirmName")){


document.getElementById("orderNumber").innerHTML =
localStorage.getItem("orderNumber");


document.getElementById("orderDate").innerHTML =
localStorage.getItem("orderDate");



document.getElementById("confirmName").innerHTML =
localStorage.getItem("customerName");



document.getElementById("confirmEmail").innerHTML =
localStorage.getItem("customerEmail");



document.getElementById("confirmPhone").innerHTML =
localStorage.getItem("customerPhone");



document.getElementById("confirmStarter").innerHTML =
localStorage.getItem("customerStarter");



document.getElementById("confirmDish").innerHTML =
localStorage.getItem("customerDish");



document.getElementById("confirmVegetarian").innerHTML =
localStorage.getItem("customerVegetarian");



document.getElementById("confirmDessert").innerHTML =
localStorage.getItem("customerDessert");



document.getElementById("confirmDrink").innerHTML =
localStorage.getItem("customerDrink");



document.getElementById("confirmInstructions").innerHTML =
localStorage.getItem("customerInstructions");



document.getElementById("confirmPayment").innerHTML =
localStorage.getItem("customerPayment");


}







// -------------------------
// Contact Form Validation
// (YOUR EMAIL VALIDATION KEPT)
// -------------------------

let contactForm = document.getElementById("contactForm");


if(contactForm){


contactForm.addEventListener("submit", function(event){


event.preventDefault();



let fullname = document.getElementById("fullname").value.trim();

let email = document.getElementById("email").value.trim();

let phone = document.getElementById("phone").value.trim();

let message = document.getElementById("message").value.trim();


let emailPattern = /^[^\s@]+@[^\s@]+\.com$/;



let cleanPhone = phone.replace(/\s+/g,"");



let phonePattern = /^(?:\+254|254|0)(7|1)[0-9]{8}$/;



if(!emailPattern.test(email)){


alert("Please enter a valid email address.");

return;


}




if(!phonePattern.test(cleanPhone)){


alert("Please enter a valid Kenyan phone number.");

return;


}




if(message===""){


alert("Please enter your message.");

return;


}




let reference =
"FID-CON-" + Math.floor(Math.random()*90000+10000);



localStorage.setItem("contactReference", reference);

localStorage.setItem("contactMessage", message);



alert(
"Message Submitted Successfully!\n\n" +
"Thank you " + fullname +
". Your enquiry has been received by Fresh Italian Delights.\n\n" +
"Reference Number: " + reference
);



contactForm.reset();



});


}






// -------------------------
// Dynamic Content #1
// About Us
// -------------------------

let aboutBtn = document.getElementById("aboutBtn");


if(aboutBtn){


aboutBtn.addEventListener("click", function(){


let info = document.getElementById("aboutInfo");



if(info.style.display==="none"){


info.style.display="block";

aboutBtn.innerHTML="Show Less";


}

else{


info.style.display="none";

aboutBtn.innerHTML="Learn More";


}



});


}






// -------------------------
// Dynamic Content #2
// Gallery Heading Colour
// -------------------------

let galleryBtn = document.getElementById("galleryBtn");


if(galleryBtn){


galleryBtn.addEventListener("click", function(){


let heading = document.getElementById("galleryHeading");



if(heading.style.color==="gold"){


heading.style.color="#f2e9e1";


}

else{


heading.style.color="gold";


}



});


}