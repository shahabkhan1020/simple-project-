let input = "";

const screen = document.getElementById("screen");

function append(value) {
  input += value;
  screen.innerText = input;
}

function clearInput() {
  input = "";
  screen.innerText = "0";
}

function calculate() {
  try {
    input = eval(input).toString();
    screen.innerText = input;
  } catch (error) {
    screen.innerText = "Error";
    input = "";
  }
}