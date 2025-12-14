// ✅ Lógica pura (testeable con Jasmine)
function calculateTotal(principal, rate, years) {
  const interest = principal * (rate / 100) * years;
  const p = principal + interest; // 👈 variable p (Watch)
  return Number(p.toFixed(2));
}

// ✅ Función UI (usa DOM)
function calculate() {
  const principalInput = document.getElementById("principal");
  const rateInput = document.getElementById("rate");
  const yearsInput = document.getElementById("years");

  const principal = parseFloat(principalInput.value);
  const rate = parseFloat(rateInput.value);
  const years = parseInt(yearsInput.value, 10);

  if (isNaN(principal) || isNaN(rate) || isNaN(years)) {
    alert("Please enter valid numbers in all fields.");
    return;
  }

  const p = calculateTotal(principal, rate, years);

  const resultValue = document.getElementById("result-value");
  resultValue.textContent = `$${p.toFixed(2)}`; // 👈 breakpoint para .toFixed
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTotal };
}