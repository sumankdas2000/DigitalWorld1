document.addEventListener('DOMContentLoaded', () => {
    const toggleLoginBtn = document.getElementById('toggleLoginBtn');
    const toggleSignupBtn = document.getElementById('toggleSignupBtn');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Switch to Signup view
    toggleSignupBtn.addEventListener('click', () => {
        toggleSignupBtn.classList.add('active');
        toggleLoginBtn.classList.remove('active');
        
        signupForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    });

    // Switch to Login view
    toggleLoginBtn.addEventListener('click', () => {
        toggleLoginBtn.classList.add('active');
        toggleSignupBtn.classList.remove('active');
        
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    });

    // Form Submissions
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        console.log('Logging in with:', { email, password });
        // Handle your backend login logic here
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log('Registering with:', { username, email, password });
        // Handle your backend registration logic here
    });
});