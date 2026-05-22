let count = 0;

const value = document.getElementById("value");

const decreaseBtn = document.querySelector(".decrease");

const increaseBtn = document.querySelector(".increase");

const resetBtn = document.querySelector(".reset");


decreaseBtn.addEventListener("click", function () {

    count--;

    updateCounter();
});


increaseBtn.addEventListener("click", function () {

    count++;

    updateCounter();
});


resetBtn.addEventListener("click", function () {

    count = 0;

    updateCounter();
});


function updateCounter() {

    value.textContent = count;

    if (count > 0) {

        value.style.color = "green";

    } else if (count < 0) {

        value.style.color = "red";

    } else {

        value.style.color = "#222";
    }
}