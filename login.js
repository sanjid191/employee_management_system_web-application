document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('loginForm');

    if (!form) {
        return;
    }

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            });

            const result = await response.json();

            if (result.success && result.redirect) {
                window.location.assign(result.redirect);
            } else {
                alert(result.error || 'Invalid username or password.');
            }
        } catch (error) {
            alert('Unable to process the login request.');
            console.error(error);
        }
    });
});
