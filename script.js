function goBack() {
  window.location.href = "index.html";
}

function getApiBaseUrl() {
  const origin = window.location.origin;
  if (origin && origin !== "null") {
    return origin;
  }
  return "http://127.0.0.1:5000";
}

async function submitForm(form, endpoint) {
  const formData = new FormData(form);
  const url = `${getApiBaseUrl()}${endpoint}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const result = await response.json();
    alert(result.message || "Submitted successfully");
    form.reset();
  } catch (error) {
    console.error(error);
    alert("Submission failed. Make sure the Flask server is running on http://127.0.0.1:5000.");
  }
}

function openMap(locationInputId) {
  const locationInput = document.getElementById(locationInputId);

  if (!locationInput || !locationInput.value.trim()) {
    alert("Enter a location first 📍");
    return;
  }

  const url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(locationInput.value.trim());
  window.open(url, "_blank");
}

function openMapVolunteer() {
  openMap("pickup");
}

function openMapBhandara() {
  openMap("bhandaraLocation");
}

function annadan() {
  alert("🙏 Redirecting to temple organizations for Annadan...");
}

document.addEventListener("DOMContentLoaded", function () {
  const donateForm = document.getElementById("donateForm");
  if (donateForm) {
    donateForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const expiryTime = document.getElementById("expiry").value;
      const expiryDate = new Date(expiryTime);
      const now = new Date();
      const timeDiff = expiryDate - now;

      if (timeDiff <= 0) {
        alert("Food already expired ❌");
        return;
      }

      submitForm(donateForm, "/api/donate");

      const reminderTime = timeDiff - 30 * 60 * 1000;
      if (reminderTime > 0) {
        setTimeout(() => {
          alert("⏰ Reminder: Food is about to expire!");
        }, reminderTime);
      }
    });
  }

  const requestForm = document.getElementById("requestForm");
  if (requestForm) {
    requestForm.addEventListener("submit", function (e) {
      e.preventDefault();
      submitForm(requestForm, "/api/request");
    });
  }

  const volunteerForm = document.getElementById("volunteerForm");
  if (volunteerForm) {
    volunteerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      submitForm(volunteerForm, "/api/volunteer");
    });
  }

  const bhandaraForm = document.getElementById("bhandaraForm");
  if (bhandaraForm) {
    bhandaraForm.addEventListener("submit", function (e) {
      e.preventDefault();
      submitForm(bhandaraForm, "/api/bhandara");
    });
  }

  const peopleSelect = document.getElementById("people");
  const amountInput = document.getElementById("amount");
  if (peopleSelect && amountInput) {
    peopleSelect.addEventListener("change", function () {
      const value = parseInt(this.value, 10);
      amountInput.value = Number.isNaN(value) ? "" : value * 50;
    });
  }
});