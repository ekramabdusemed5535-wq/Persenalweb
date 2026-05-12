//form submition handling
document.getElementById("feedback-form")
.addEventListener("submit",function(e){
    e.preventDefault();
    alert("thanks for your feedback");
    this.reset();
});
  

