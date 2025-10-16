


// Triangle
document.getElementById("Calculate").addEventListener("click", function() {
  const b = parseFloat(document.getElementById("base").value);
  const h = parseFloat(document.getElementById("height").value);
  if (isNaN(b) || isNaN(h)) {
    alert("Please enter both base and height!");
    return;
  }
  const area = 0.5 * b * h;
  document.getElementById("result1").innerText = `Area = ${area.toFixed(2)} cm²`;
});

// Rectangle
document.getElementById("Calculate1").addEventListener("click", function() {
  const w = parseFloat(document.getElementById("base1").value);
  const l = parseFloat(document.getElementById("height1").value);
  if (isNaN(w) || isNaN(l)) {
    alert("Please enter width and length!");
    return;
  }
  const area = w * l;
  document.getElementById("result2").innerText = `Area = ${area.toFixed(2)} cm²`;
});

// Parallelogram
document.getElementById("Calculate2").addEventListener("click", function() {
  const b = parseFloat(document.getElementById("base2").value);
  const h = parseFloat(document.getElementById("height2").value);
  if (isNaN(b) || isNaN(h)) {
    alert("Please enter base and height!");
    return;
  }
  const area = b * h;
  document.getElementById("result3").innerText = `Area = ${area.toFixed(2)} cm²`;
});

// Rhombus
document.getElementById("Calculate3").addEventListener("click", function() {
  const d1 = parseFloat(document.getElementById("base3").value);
  const d2 = parseFloat(document.getElementById("height3").value);
  if (isNaN(d1) || isNaN(d2)) {
    alert("Please enter diagonals!");
    return;
  }
  const area = 0.5 * d1 * d2;
  document.getElementById("result4").innerText = `Area = ${area.toFixed(2)} cm²`;
});

// Pentagon
document.getElementById("Calculate4").addEventListener("click", function() {
  const p = parseFloat(document.getElementById("base4").value);
  const b = parseFloat(document.getElementById("height4").value);
  if (isNaN(p) || isNaN(b)) {
    alert("Please enter p and b!");
    return;
  }
  const area = 0.5 * p * b;
  document.getElementById("result5").innerText = `Area = ${area.toFixed(2)} cm²`;
});

// Ellipse
document.getElementById("Calculate5").addEventListener("click", function() {
  const a = parseFloat(document.getElementById("base5").value);
  const b = parseFloat(document.getElementById("height5").value);
  if (isNaN(a) || isNaN(b)) {
    alert("Please enter a and b!");
    return;
  }
  const area = Math.PI * a * b;
  document.getElementById("result6").innerText = `Area = ${area.toFixed(2)} cm²`;
});



