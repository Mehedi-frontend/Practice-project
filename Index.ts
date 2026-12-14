const body = document.getElementById("body") as HTMLBodyElement;
const button = document.querySelectorAll("li") as NodeListOf<HTMLLIElement>;


button.forEach((btn) => {
  return btn.addEventListener("click", () => {
    let className: string = btn.classList[0];
    let color: string = "";
    if (className === "red") {
      color = "#ff7675";
    }else if (className === "green"){
      color = "#55EFC4";
    }else if (className === "blue"){
      color = "#74B9FF";
    }else if (className === "pink"){
      color = "#fd79a8";
    }
    body.style.backgroundColor = color;
  })
})


let height = document.getElementById("height") as HTMLInputElement;
let width = document.getElementById("width") as HTMLInputElement;
let btn = document.getElementById("btn") as HTMLButtonElement;
let score = document.getElementById("score") as HTMLHeadingElement;
let result = document.querySelector(".result") as HTMLDivElement;

let form = document.getElementById("form")as HTMLFormElement;

btn.addEventListener("click", () => {
  let newheight:number = parseFloat(height.value);
  let newWidth:number = parseFloat(width.value);
  newheight = newheight / 100;
  let sqrheight:number = newheight * newheight;
  let bmi:number = newWidth / sqrheight;
  score.textContent = bmi.toFixed(2);

  let newscore: number = Number(bmi);
  result.style.display = "block";

  if (newscore < 18.6) {
    score.style.background = "#ffeaa7";
  }else if (24.9 > newscore && newscore > 18.6){
    score.style.background = "#55efc4";
  }else {
    score.style.background = "#d63031";
  }

});

form.addEventListener("submit", (e) => {
e.preventDefault();
})