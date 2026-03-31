let images=["img1.png","img2.png","img3.png","img4.png"];
let i=0;

function changeSlide(){
i=(i+1)%images.length;
document.getElementById("slide").src=images[i];
}

setInterval(changeSlide,3000);


function validateForm(){

let inputs=document.querySelectorAll("form input");

for(let j=0;j<inputs.length;j++){

if(inputs[j].value.trim()==""){
alert("Please fill all fields before submitting");
return false;
}

}

alert("Camp request submitted successfully!");
return true;

}
