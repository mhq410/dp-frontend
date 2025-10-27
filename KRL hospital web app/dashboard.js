// ---------------------------
// Doctor Data
// ---------------------------
const doctors = [
  { name: "Dr. Sara Ahmed", specialty: "Cardiologist", available: ["10:00 AM", "11:30 AM", "02:00 PM"] },
  { name: "Dr. Ali Raza", specialty: "Dermatologist", available: ["09:00 AM", "01:00 PM", "04:30 PM"] },
  { name: "Dr. Ayesha Khan", specialty: "Pediatrician", available: ["08:30 AM", "12:30 PM", "03:00 PM"] },
  { name: "Dr. Hamza Malik", specialty: "Orthopedic", available: ["09:30 AM", "11:00 AM", "01:30 PM"] }
];

// ---------------------------
// Display Doctors
// ---------------------------
const doctorContainer = document.getElementById("doctorContainer");

function displayDoctors() {
  doctors.forEach((doc, index) => {
    const card = document.createElement("div");
    card.classList.add("doctor-card");

    card.innerHTML = `
      <h3>${doc.name}</h3>
      <p><strong>Specialty:</strong> ${doc.specialty}</p>
      <p><strong>Available Slots:</strong> ${doc.available.join(", ")}</p>
      <button class="book-btn" onclick="openModal(${index})">Book Appointment</button>
    `;

    doctorContainer.appendChild(card);
  });
}

displayDoctors();

// ---------------------------
// Booking Modal Logic
// ---------------------------
const modal = document.getElementById("bookingModal");
const doctorInfo = document.getElementById("doctorInfo");
const appointmentTime = document.getElementById("appointmentTime");

function openModal(index) {
  const doctor = doctors[index];
  modal.style.display = "flex";
  doctorInfo.textContent = `${doctor.name} - ${doctor.specialty}`;
  
  // Populate available times
  appointmentTime.innerHTML = "";
  doctor.available.forEach(time => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    appointmentTime.appendChild(option);
  });
}

function closeModal() {
  modal.style.display = "none";
}

function confirmBooking() {
  const time = appointmentTime.value;
  alert(`✅ Appointment booked with ${doctorInfo.textContent} at ${time}`);
  closeModal();
}

// Close modal when clicking outside content
window.onclick = function(event) {
  if (event.target === modal) {
    closeModal();
  }
};
