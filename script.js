function validateForm() {
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const msg = document.getElementById("msg");

      if (!email.includes("@")) {
        msg.textContent = "Please enter a valid email.";
        return false;
      }
      if (phone.length < 10 || isNaN(phone)) {
        msg.textContent = "Please enter a valid 10-digit phone number.";
        return false;
      }
      msg.textContent = "";
      alert("Form submitted successfully!");
      return true;
    }