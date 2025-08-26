let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let box = document.querySelector("div");


btn.addEventListener("click", function () {
   let randomcolor = getrandomcolor (); 
   h1.innerText = randomcolor;
  box.style.backgroundColor = randomcolor;
  document.body.style.backgroundColor = randomcolor;
    
});

let getrandomcolor = function () {
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);

    let color = `rgb(${red}, ${green}, ${blue}) `;
    return color;
}
