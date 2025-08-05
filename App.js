// Converts between decimal and binary based on the selected option
function convert() {
  const input = document.getElementById("numberInput").value.trim(); 
  const type = document.getElementById("conversionType").value; 
  const result = document.getElementById("conversionResult"); 

  if (type === "toBinary") {
    // Convert Decimal → Binary
    result.textContent = parseInt(input, 10).toString(2);
  } else {
    // Convert Binary → Decimal
    result.textContent = parseInt(input, 2).toString(10);
  }
}

// Performs binary arithmetic (+, -, *, /) between two binary numbers
function calculate() {
  const b1 = document.getElementById("bin1").value.trim();
  const b2 = document.getElementById("bin2").value.trim(); 
  const op = document.getElementById("operator").value;
  const result = document.getElementById("calcResult");

  // Validate both inputs (must only contain 0 or 1, optional minus sign)
  if (!/^-?[01]+$/.test(b1)) {
    result.textContent = "Binary 1 invalid.";
    return;
  }
  if (!/^-?[01]+$/.test(b2)) {
    result.textContent = "Binary 2 invalid.";
    return;
  }

  // Convert binary strings to decimal numbers
  const n1 = parseInt(b1, 2);
  const n2 = parseInt(b2, 2);
  let calc;

  // Perform calculation based on operator
  if (op === "+") calc = n1 + n2;            
  if (op === "-") calc = n1 - n2;           
  if (op === "*") calc = n1 * n2;            
  if (op === "/") {                          
    // Prevent divide-by-zero error
    if (n2 === 0) {                          
      result.textContent = "Error: Division by zero.";
      return;
    }
     // Integer division only
    calc = Math.floor(n1 / n2);             
  }

  // Display result in both decimal and binary
  result.textContent = `Decimal: ${calc} — Binary: ${calc.toString(2)}`;
}

// Evaluates a BODMAS expression containing binary numbers
function evaluateExpression() {
  const input = document.getElementById("bodmasInput").value; // Get the expression
  // Replace binary numbers with their decimal equivalents
  const binaryExpr = input.replace(/[01]+/g, match => parseInt(match, 2));
  // Evaluate the decimal expression using JavaScript's eval()
  const decimalResult = eval(binaryExpr);
  // Display the result in binary
  document.getElementById("bodmasResult").textContent = decimalResult.toString(2);
}

// Loads the ASCII table into the HTML table body
function loadAsciiTable() {
  const body = document.getElementById("asciiTableBody");
  // Digits (0–9)
  for (let i = 48; i <= 57; i++) addAsciiRow(i);
  // Capital letters (A–Z)
  for (let i = 65; i <= 90; i++) addAsciiRow(i);
  // Lowercase letters (a–z)
  for (let i = 97; i <= 122; i++) addAsciiRow(i);
}

// Adds a single ASCII row to the table
function addAsciiRow(code) { // Character symbol
  const symbol = String.fromCharCode(code);             
      // Binary representation (8 bits)
  const binary = code.toString(2).padStart(8, "0");   
// HTML code
  const htmlCode = `&#${code};`;                          
  const desc = /[A-Z]/.test(symbol) ? "Capital " + symbol :
               /[a-z]/.test(symbol) ? "Lowercase " + symbol :
               "Digit " + symbol;                    

  // Create table row with columns
  const row = `<tr>
    <td>${symbol}</td>
    <td>${binary}</td>
    <td>${htmlCode}</td>
    <td>${desc}</td>
  </tr>`;
  // Append to table body
  document.getElementById("asciiTableBody").innerHTML += row;
}

// Run ASCII table loader when page finishes loading
window.onload = loadAsciiTable;
