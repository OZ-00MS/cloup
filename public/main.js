 VANTA.GLOBE({
      el: "#your-element-selector",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      scale: 1.0,
      scaleMobile: 1.0
    });
  const form = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent default form submit

    const formData = new FormData(form);
    const data = {
      username: formData.get("username"),
      password: formData.get("password")
    };

    try {
      const response = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      // Show the message inside the same page
      message.textContent = result.message;
      message.style.color = result.success ? "lightgreen" : "red";

      // Optional: redirect after 1-2s if login successful
      // if (result.success) setTimeout(() => window.location.href = "/home.html", 1500);

    } catch (err) {
      message.textContent = "Server error ❌";
      message.style.color = "red";
    }
  });
