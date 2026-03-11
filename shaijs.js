function toggleSidebar(){

let sidebar = document.getElementById("sidebar");

if(sidebar.style.right === "0px"){
sidebar.style.right = "-250px";
}else{
sidebar.style.right = "0px";
}

}



function scrollToServices(){
document.getElementById("contact").scrollIntoView({
behavior:"smooth"
});
}

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

});