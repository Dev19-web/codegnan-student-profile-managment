// ---------------- PROFILE PAGE ACCESS CHECK (IMPORTANT) ----------------
// Paste this at the very TOP of your script (before DOMContentLoaded)

if (window.location.pathname.includes("ProfilePage.html")) {

    // Check login
    if (!localStorage.getItem("loggedInUser")) {
        alert("You must enter login credentials to access this page.");
        window.location.href = "E:\\loginpage.html";
    }

    // Prevent back button going to profile after logout
    window.history.forward();
    setTimeout(() => window.history.forward(), 0);
}


// ---------------- MAIN SCRIPT ----------------
document.addEventListener("DOMContentLoaded", () => {
  const formInputs = document.querySelectorAll("#studentForm input");
  const editBtn = document.getElementById("editBtn");
  const saveBtn = document.getElementById("saveBtn");

  if (formInputs.length > 0 && editBtn && saveBtn) {
    // Load saved data from localStorage
    formInputs.forEach(input => {
      const savedValue = localStorage.getItem(input.id);
      if (savedValue) input.value = savedValue;
    });

    // Enable editing
    editBtn.addEventListener("click", () => {
      formInputs.forEach(input => input.removeAttribute("readonly"));
      saveBtn.disabled = false;
      editBtn.disabled = true;
    });

    // Save updated data
    saveBtn.addEventListener("click", () => {
      formInputs.forEach(input => {
        input.setAttribute("readonly", true);
        localStorage.setItem(input.id, input.value);
      });
      alert("Details saved successfully!");
      saveBtn.disabled = true;
      editBtn.disabled = false;
    });
  }

  // ---------------- LOGIN PAGE SCRIPT ----------------
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const showSignUp = document.getElementById('showSignUp');
  const showLogin = document.getElementById('showLogin');
  const loginMsg = document.getElementById('loginMsg');
  const signupMsg = document.getElementById('signupMsg');

  if (loginForm && signupForm) {

    // Switch between Login and Sign Up
    showSignUp.addEventListener('click', (e) => {
      e.preventDefault();
      loginForm.style.display = 'none';
      signupForm.style.display = 'block';
      loginMsg.textContent = '';
      signupMsg.textContent = '';
    });

    showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      signupForm.style.display = 'none';
      loginForm.style.display = 'block';
      loginMsg.textContent = '';
      signupMsg.textContent = '';
    });

    // Signup logic
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value.trim();

      if (!name || !email || !password) {
        signupMsg.textContent = "All fields are required!";
        signupMsg.style.color = "red";
        return;
      }

      const user = { name, email, password };
      localStorage.setItem(email, JSON.stringify(user));
      signupMsg.style.color = "green";
      signupMsg.textContent = "Account created successfully! You can now login.";

      signupForm.reset();

      setTimeout(() => {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
      }, 1500);
    });

    // Login logic
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value.trim();

      const storedUser = localStorage.getItem(email);

      if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.password === password) {

          // ⭐ Save login session
          localStorage.setItem("loggedInUser", email);

          loginMsg.style.color = "green";
          loginMsg.textContent = "Login successful! Redirecting...";

          setTimeout(() => {
            window.location.href = "E:\\ProfilePage.html";
          }, 1200);

        } else {
          loginMsg.style.color = "red";
          loginMsg.textContent = "Incorrect password!";
        }
      } else {
        loginMsg.style.color = "red";
        loginMsg.textContent = "No account found with this email!";
      }
    });
  }
});

// ---------------- LOGOUT BUTTON (PROFILE PAGE) ----------------
const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {

      // Remove login session
      localStorage.removeItem('loggedInUser');

      // Redirect to login page
      window.location.href = "E:\\loginpage.html";
    });
}
