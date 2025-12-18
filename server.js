const express = require("express");
const app = express();
const PORT = 3000;

// --------------------
// MIDDLEWARE
// --------------------

// Parse URL-encoded bodies (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// Parse JSON bodies (for AJAX)
app.use(express.json());

// Serve static files from "public" folder (CSS, JS, images)
app.use(express.static("public"));

// --------------------
// ROUTES
// --------------------

// Serve the login page
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Handle login form POST (AJAX)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // --------------------
  // Simple test credentials
  // --------------------
  const TEST_USER = "admin";
  const TEST_PASS = "1234";

  if (username === TEST_USER && password === TEST_PASS) {
    // Send JSON response instead of HTML
    res.json({ success: true, message: "Login successful ✅" });
  } else {
    res.json({ success: false, message: "Invalid username or password ❌" });
  }
});

// --------------------
// START SERVER
// --------------------
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
