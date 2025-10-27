// Simple Calendar Script with booked dates
const calendarContainer = document.getElementById("calendar");

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const bookedDates = [4, 8, 13, 19, 27]; // Example booked days

let html = "<table><thead><tr>";
days.forEach(day => {
  html += `<th>${day}</th>`;
});
html += "</tr></thead><tbody>";

let dayCount = 1;
for (let i = 0; i < 5; i++) {
  html += "<tr>";
  for (let j = 0; j < 7; j++) {
    if (dayCount <= 30) {
      const booked = bookedDates.includes(dayCount) ? "booked" : "";
      html += `<td class="${booked}">${dayCount}</td>`;
      dayCount++;
    } else {
      html += "<td></td>";
    }
  }
  html += "</tr>";
}
html += "</tbody></table>";

calendarContainer.innerHTML = html;
