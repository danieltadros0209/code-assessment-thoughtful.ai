function sort(width, height, length, mass) {
  const volume = width * height * length;
  
  const bulky =
    volume >= 1000000 ||
    width >= 150 ||
    height >= 150 ||
    length >= 150;

  const heavy = mass >= 20;

  if (bulky && heavy) return "REJECTED";
  if (bulky || heavy) return "SPECIAL";
  return "STANDARD";
}

function handleSort() {
  const width = Number(document.getElementById("width").value);
  const height = Number(document.getElementById("height").value);
  const length = Number(document.getElementById("length").value);
  const mass = Number(document.getElementById("mass").value);

  if ([width, height, length, mass].some(v => isNaN(v) || v < 0)) {
    document.getElementById("result").innerHTML = "Please enter valid values.";
    return;
  }

  const result = sort(width, height, length, mass);
  document.getElementById("result").innerHTML = "Result: " + result;
}
