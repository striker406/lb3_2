javascript:(function () {
  const rows = document.querySelectorAll("table tr");
  let maxTemp = null;
  let maxDate = "";

  for (let i = 0; i < rows.length; i++) {
    const cells = rows[i].getElementsByTagName("td");
    if (cells.length < 4) {
      continue;
    }
    const text = cells[3].textContent.trim();
    if (text === "") {
      continue;
    }
    const temp = parseFloat(text);
    if (isNaN(temp)) {
      continue;
    }
    if (maxTemp === null || temp > maxTemp) {
      maxTemp = temp;
      maxDate = cells[2].textContent.trim();
    }
  }

  alert("Найбільш спекотний день: " + maxDate + "\nТемпература: " + maxTemp + " °C");
})();