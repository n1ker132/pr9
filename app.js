let count = 0;

const value = document.getElementById("value");

document.getElementById("decrease").addEventListener("click", function () {
    count--;
    updateCounter();
});

document.getElementById("increase").addEventListener("click", function () {
    count++;
    updateCounter();
});

document.getElementById("reset").addEventListener("click", function () {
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