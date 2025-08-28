const fs = require("fs");

// ---------- Decode base-N string ----------
function decodeBaseToInt(base, value) {
  return parseInt(value, parseInt(base, 10));
}

// ---------- Polynomial helpers ----------
function lagrangeInterpolation(points, k) {
  // Initialize coefficients array of degree (k-1)
  let coeffs = Array(k).fill(0);

  for (let i = 0; i < k; i++) {
    let xi = points[i].x;
    let yi = points[i].y;

    // Start with basis polynomial = [1]
    let basis = [1];
    let denom = 1;

    for (let j = 0; j < k; j++) {
      if (i === j) continue;
      let xj = points[j].x;

      // Multiply basis by (x - xj)
      let newBasis = Array(basis.length + 1).fill(0);
      for (let p = 0; p < basis.length; p++) {
        newBasis[p] += -xj * basis[p];
        newBasis[p + 1] += basis[p];
      }
      basis = newBasis;

      denom *= (xi - xj);
    }

    // Scale basis by yi/denom
    let scale = yi / denom;
    for (let p = 0; p < basis.length; p++) {
      coeffs[p] += basis[p] * scale;
    }
  }

  return coeffs;
}

// ---------- Main ----------
function main() {
  // Step 1: Read input JSON
  const rawData = fs.readFileSync("input2.json", "utf8");
  const data = JSON.parse(rawData);

  const n = data.keys.n;
  const k = data.keys.k;

  // Step 2: Decode Y values
  const points = Object.keys(data)
    .filter((key) => key !== "keys")
    .map((x) => ({
      x: parseInt(x, 10),
      y: decodeBaseToInt(data[x].base, data[x].value),
    }));

  console.log("Decoded Points (x,y):", points);

  // Step 3: Find coefficients using Lagrange interpolation
  const coeffs = lagrangeInterpolation(points, k);

  console.log("\nPolynomial Coefficients:");
  coeffs.forEach((c, i) => {
    console.log(`a${i} = ${Math.round(c)}`);
  });

  console.log(
    `\nPolynomial: f(x) = ${coeffs
      .map((c, i) => `${Math.round(c)}*x^${i}`)
      .join(" + ")}`
  );
}

main();