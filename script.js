const submitBtn = document.querySelector(".submit-button");

const rateOps = document.querySelector(".rate-options");

const spans = document.querySelectorAll(".rate-options span");

const ratingCont = document.querySelector(".rating");

const submitedCont = document.querySelector(".submited");

const selection = document.querySelector(".selection")

rateOps.addEventListener("pointerover", (e)=>{
   const span = e.target;

   if (!span.matches("span")) return;

   const currentValue = Number(span.textContent);

   

   spans.forEach((span)=>{
      const value = Number(span.textContent);

      if (value <= currentValue){
         span.classList.add("active")
      }else{
         span.classList.remove("active")
      }

   })
})


rateOps.addEventListener("pointerleave", ()=>{
   spans.forEach((span)=>{
      span.classList.remove("active")
   })
})



let selectedValue = 0;

rateOps.addEventListener("click", (e) => {
  const currentSpan = e.target;

  if (!currentSpan.matches("span")) return;

  const currentValue = Number(currentSpan.textContent);

  if (selectedValue === currentValue) {
    selectedValue = 0;

    spans.forEach(span => {
      span.classList.remove("selected");
    });

    return;
  }

  selectedValue = currentValue;

  spans.forEach(span => {
    const value = Number(span.textContent);

    if (value <= selectedValue) {
      span.classList.add("selected");
    } else {
      span.classList.remove("selected");
    }
  });
});


submitBtn.addEventListener("click", () => {
  if (selectedValue === 0) {
    spans.forEach((span) => {
      span.classList.add("error");

      setTimeout(() => {
        span.classList.remove("error");
      }, 350);
    });

    return;
  }

  ratingCont.style.display = "none";
  submitedCont.style.display = "flex"

  selection.textContent += ` ${selectedValue} out of 5`;
});