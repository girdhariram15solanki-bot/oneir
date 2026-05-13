// --- DATABASE LOGIC ---

// 1. Handle SIGNUP
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const user = {
            name: document.getElementById('username').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value
        };

        // Save data to LocalStorage (This is your temporary database)
        localStorage.setItem(user.email, JSON.stringify(user));
        
        alert("Registration Successful! Redirecting to Login...");
        window.location.href = 'login.html';
    });
}

// 2. Handle LOGIN
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;

        // Fetch data from LocalStorage
        const storedUser = localStorage.getItem(email);

        if (storedUser) {
            const userData = JSON.parse(storedUser);
            if (userData.password === pass) {
                alert("Access Granted. Welcome back, " + userData.name);
                window.location.href = 'index.html'; // Or a dashboard page
            } else {
                alert("Error: Incorrect Password.");
            }
        } else {
            alert("Error: User not found. Please Sign Up first.");
        }
    });
}
