function checkNumber() {
  const inputValue = document.getElementById("numberInput").value;
  const num = Number(inputValue);
  const resultDiv = document.getElementById("result");

  if (inputValue.trim() === "" || isNaN(num)) {
    resultDiv.innerHTML = "⚠️ Please enter a number!";
  } else if (num % 2 === 0) {
    resultDiv.innerHTML = num + " is an Even number ✅";
  } else {
    resultDiv.innerHTML = num + " is an Odd number 🔢";
  }
}
