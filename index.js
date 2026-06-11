const buttonsEl = document.querySelectorAll("button");
const inputFieldEl = document.getElementById("result");
const deleteLastEl = document.getElementById("del-last");
const multiplyEl = document.getElementById("multiply");
const divideEl = document.getElementById("divide");
const substEl = document.getElementById("subtract");
const additionEl = document.getElementById("addition");
const exponentialEl = document.getElementById("exponential");

for (let i = 0; i < buttonsEl.length; i++) {
  buttonsEl[i].addEventListener("click", () => {
    const buttonValue = buttonsEl[i].textContent.trim();

    if (buttonsEl[i] === deleteLastEl) {
      deleteValue();
    } else if (buttonValue === "C") {
      clearResult();
    } else if (buttonValue === "=") {
      calculateResult();
    } else if (buttonsEl[i] === multiplyEl) {
      appendValue(" * ");
    } else if (buttonsEl[i] === divideEl) {
      appendValue(" / ");
    } else if (buttonsEl[i] === substEl) {
      appendValue(" - ");
    } else if (buttonsEl[i] === additionEl) {
      appendValue(" + ");
    } else if (buttonsEl[i] === exponentialEl) {
      appendValue("**(");
    } else {
      appendValue(buttonValue);
    }
  });
}

function clearResult() {
  inputFieldEl.value = "";
}

function calculateResult() {
  const expression = inputFieldEl.value.trim();

  if (expression.length === 0) {
    inputFieldEl.value = "";
    return;
  }

  try {
    inputFieldEl.value = eval(expression);
  } catch (error) {
    inputFieldEl.value = "Error";
  }
}

function appendValue(buttonValue) {
  inputFieldEl.value += buttonValue;
}

function deleteValue() {
  inputFieldEl.value = inputFieldEl.value.slice(0, -1);
}
