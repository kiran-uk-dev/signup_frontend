const form = document.getElementById('signupForm');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('http://localhost:3000/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Signup failed');
            return;
        }

        alert(data.message || 'Signup successful');
        form.reset();
    } catch (error) {
        console.error(error);
        alert('Backend connection failed');
    }
});