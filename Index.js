"use strict";
const body = document.getElementById("body");
const button = document.querySelectorAll("li");
button.forEach((btn) => {
    return btn.addEventListener("click", () => {
        let className = btn.classList[0];
        let color = "";
        if (className === "red") {
            color = "#ff7675";
        }
        else if (className === "green") {
            color = "#55EFC4";
        }
        else if (className === "blue") {
            color = "#74B9FF";
        }
        else if (className === "pink") {
            color = "#fd79a8";
        }
        body.style.backgroundColor = color;
    });
});
let height = document.getElementById("height");
let width = document.getElementById("width");
let btn = document.getElementById("btn");
let score = document.getElementById("score");
let result = document.querySelector(".result");
let form = document.getElementById("form");
btn.addEventListener("click", () => {
    let newheight = parseFloat(height.value);
    let newWidth = parseFloat(width.value);
    newheight = newheight / 100;
    let sqrheight = newheight * newheight;
    let bmi = newWidth / sqrheight;
    score.textContent = bmi.toFixed(2);
    let newscore = Number(bmi);
    result.style.display = "block";
    if (newscore < 18.6) {
        score.style.background = "#ffeaa7";
    }
    else if (24.9 > newscore && newscore > 18.6) {
        score.style.background = "#55efc4";
    }
    else {
        score.style.background = "#d63031";
    }
});
form.addEventListener("submit", (e) => {
    e.preventDefault();
});
