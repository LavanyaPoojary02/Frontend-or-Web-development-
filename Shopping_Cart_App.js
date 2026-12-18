const addCart = document.querySelectorAll(".add-to-cart");
const cartitem=document.getElementById("cartItems");
const Total=document.getElementById("total");
const check=document.querySelector(".check");
const contact=document.getElementById("contactForm");
let cartCount=0;
let totalAmt=0;
addCart.forEach(element => {
    element.addEventListener("click", function() {
         cartCount+=1;
         cartitem.textContent=`Cart Item:${cartCount}`;
         
         const productCard = element.parentElement;
         const paragraphs = productCard.querySelectorAll("p");
         let priceText=paragraphs[1].textContent;
         let  cleanPrice=priceText.replace("₹","");
         cleanPrice=cleanPrice.replace(",","");
         let price = Number(cleanPrice);

         totalAmt+=price;
         Total.textContent=`Total:${totalAmt}`;
    });
    });
    check.addEventListener("click",function(){
        if(cartCount===0){
            alert("Your cart is empty no!")
        }
    });
    contact.addEventListener("submit",function (event){
        event.preventDefault();
        alert("Thank you for contacting ShopEasy! Your message has been submitted successfully.");
    })