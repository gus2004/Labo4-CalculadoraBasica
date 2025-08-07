function sumar() {
  const numero1 = parseFloat(document.getElementById("num1").value);
  const numero2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(numero1) || isNaN(numero2)) {
    document.getElementById("resultado").innerText = "Por favor, ingresa números válidos.";
    return;
  }

  const suma = numero1 + numero2;
  document.getElementById("resultado").innerText = "La suma es: " + suma;
}

function restar() {
  const numero1 = parseFloat(document.getElementById("num1").value);
  const numero2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(numero1) || isNaN(numero2)) {
    document.getElementById("resultado").innerText = "Por favor, ingresa números válidos.";
    return;
  }

  const resta = numero1 - numero2;
  document.getElementById("resultado").innerText = "La resta es: " + resta;
}

function multiplicar() {
  const numero1 = parseFloat(document.getElementById("num1").value);
  const numero2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(numero1) || isNaN(numero2)) {
    document.getElementById("resultado").innerText = "Por favor, ingresa números válidos.";
    return;
  }

  const multiplicacion = numero1 * numero2;
  document.getElementById("resultado").innerText = "La multiplicación es: " + multiplicacion;
}

function dividir() {
  const numero1 = parseFloat(document.getElementById("num1").value);
  const numero2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(numero1) || isNaN(numero2)) {
    document.getElementById("resultado").innerText = "Por favor, ingresa números válidos.";
    return;
  }

  if (numero2 === 0) {
    document.getElementById("resultado").innerText = "Error: No se puede dividir por cero.";
    return;
  }

  const division = numero1 / numero2;
  document.getElementById("resultado").innerText = "La división es: " + division;
}
