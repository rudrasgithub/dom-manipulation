let error = document.getElementById('error-message');
let count = document.getElementById('count');
let incBtn = document.getElementById('inc');
let decBtn = document.getElementById('dec');
let clearBtn = document.getElementById('clr');

function Increment() {
    let value = Number(count.textContent)
    value+=1
    count.textContent = value;
    if(value>=1) {
        clearBtn.style.display = "inline-block";
        error.style.display = "none"
        decBtn.style = ""
    }
}

function Decrement() {
    let value = Number(count.textContent)
    if(value===0) {
        decBtn.style.cursor = "not-allowed"
    } else {
        value-=1;
        count.textContent = value;
        if(value===0) {
            error.style.display = "block"
            decBtn.style.cssText = "background-color:skyblue;cursor: not-allowed"
            clearBtn.style.display = "none"
        }
    }
}

function Clear() {
    count.textContent = 0;
    clearBtn.style.display = "none";
    decBtn.style.cssText = "background-color:skyblue;cursor: not-allowed"
    error.style.display = "block"
}

incBtn.addEventListener("click", Increment)
decBtn.addEventListener("click", Decrement)
clearBtn.addEventListener("click", Clear)