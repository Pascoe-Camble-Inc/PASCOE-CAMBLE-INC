// Pascoe & Camble Inc. - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const easterEgg = document.getElementById('easterEgg');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    // Form submission handler
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleLogin();
    });

    // Easter egg trigger - check for specific inputs
    emailInput.addEventListener('change', checkEasterEgg);
    passwordInput.addEventListener('change', checkEasterEgg);

    function handleLogin() {
        const email = emailInput.value;
        const password = passwordInput.value;

        // Client-side validation
        if (!email || !password) {
            alert('Please enter both email and password.');
            return;
        }

        console.log('Login attempt:', { email, timestamp: new Date().toISOString() });
        window.location.href = 'dashboard.html';
    }

    function checkEasterEgg() {
        const email = emailInput.value.toLowerCase();
        const password = passwordInput.value;

        // Easter egg triggers
        if ((email.includes('charles.camble') || email.includes('james.pascoe')) && 
            (password === 'curiosity_kills' || password === 'access_denied')) {
            easterEgg.style.display = 'block';
            console.log('%cYou found it!', 'color: #2d9cdb; font-size: 14px; font-weight: bold;');
        } else {
            easterEgg.style.display = 'none';
        }
    }

    // Link handlers
    document.querySelectorAll('.link-item').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkType = this.dataset.link;
            console.log('Navigation:', linkType);
            handleNavigation(linkType);
        });
    });

    function handleNavigation(page) {
        switch(page) {
            case 'about':
                alert('About P&C Inc.: Founded in 1987, we explore the unknown.');
                break;
            case 'careers':
                alert('Careers: Interested? Contact: careers@pcinc.research');
                break;
            case 'contact':
                alert('Contact: contact@pcinc.research | +1-555-PASCOE');
                break;
            default:
                console.log('Unknown page:', page);
        }
    }

    // Hidden console messages
    console.log('%cPASCOE & CAMBLE INC. - CLASSIFIED SYSTEM', 'color: #2d9cdb; font-size: 16px; font-weight: bold;');
    console.log('%cWelcome. Your session is being monitored.', 'color: #888; font-size: 12px;');
});
