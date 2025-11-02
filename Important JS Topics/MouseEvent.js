const box = document.getElementById("Box");
const btn = document.getElementById("btn");

btn.addEventListener("click", (x) => {
                                    box.style.backgroundColor = "yellow";
                                    x.target.style.backgroundColor = "green";  //x.target => btn
                                    box.textContent = "I am Clicked";});

btn.addEventListener("mouseover", (x) => {
                                    box.style.backgroundColor = "tomato";
                                    x.target.style.backgroundColor = "lightblue"; //x.target => btn
                                    box.textContent = "I am hovering";});
btn.addEventListener("mouseout", (x) => {
                                    box.style.backgroundColor = "magenta";
                                    x.target.style.backgroundColor = "pink"; //x.target => btn
                                    box.textContent = "Again Click";});