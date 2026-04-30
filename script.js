document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const header = document.querySelector('.header');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            header.classList.toggle('nav-active');
            
            // Toggle icon between bars and times
            const icon = mobileMenuBtn.querySelector('i');
            if (header.classList.contains('nav-active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (header.classList.contains('nav-active')) {
                    header.classList.remove('nav-active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }

                // Smooth scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for scroll animations (Premium feel)
    const fadeElements = document.querySelectorAll('.step-card, .feature-list li, .template-card');
    
    // Add initial styles for fading
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // Simple editor mockup animation in Features section
    const editorItems = document.querySelectorAll('.sidebar-item');
    let currentIndex = 0;

    setInterval(() => {
        editorItems.forEach(item => item.classList.remove('active'));
        if (editorItems.length > 0) {
            editorItems[currentIndex].classList.add('active');
            currentIndex = (currentIndex + 1) % editorItems.length;
        }
    }, 2000);

    // ==========================================
    // AUTHENTICATION LOGIC
    // ==========================================
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const authModal = document.getElementById('authModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const authForm = document.getElementById('authForm');
    
    const modalTitle = document.getElementById('modalTitle');
    const nameGroup = document.getElementById('nameGroup');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const authSwitchText = document.getElementById('authSwitchText');
    const authSwitchBtn = document.getElementById('authSwitchBtn');
    const authMessage = document.getElementById('authMessage');

    let isLoginMode = true;

    // Backend URL (assuming it runs on port 5000)
    const API_URL = 'http://localhost:5000/api/auth';

    function setAuthMode(login) {
        isLoginMode = login;
        authMessage.innerText = '';
        authMessage.style.color = 'inherit';
        authForm.reset();

        if (isLoginMode) {
            modalTitle.innerText = 'Log In';
            nameGroup.style.display = 'none';
            document.getElementById('name').removeAttribute('required');
            authSubmitBtn.innerText = 'Log In';
            authSwitchText.innerText = "Don't have an account?";
            authSwitchBtn.innerText = 'Sign Up';
        } else {
            modalTitle.innerText = 'Sign Up';
            nameGroup.style.display = 'block';
            document.getElementById('name').setAttribute('required', 'true');
            authSubmitBtn.innerText = 'Sign Up';
            authSwitchText.innerText = "Already have an account?";
            authSwitchBtn.innerText = 'Log In';
        }
    }

    function openModal(login) {
        setAuthMode(login);
        authModal.classList.add('active');
    }

    function closeModal() {
        authModal.classList.remove('active');
        authForm.reset();
        authMessage.innerText = '';
    }

    if (loginBtn) loginBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(true); });
    if (signupBtn) signupBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(false); });
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal on outside click
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) closeModal();
        });
    }

    if (authSwitchBtn) {
        authSwitchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            setAuthMode(!isLoginMode);
        });
    }

    // Handle Form Submission (API Call to Node.js backend)
    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const name = document.getElementById('name').value;

            authSubmitBtn.disabled = true;
            authSubmitBtn.innerText = 'Processing...';
            authMessage.innerText = '';

            const endpoint = isLoginMode ? '/login' : '/signup';
            const payload = isLoginMode ? { email, password } : { name, email, password };

            try {
                const response = await fetch(`${API_URL}${endpoint}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (response.ok) {
                    authMessage.style.color = '#27c93f'; // Green success color
                    authMessage.innerText = `${data.message}. Redirecting...`;
                    
                    // Store JWT token securely (localStorage for now, HTTP-only cookie is better for prod)
                    localStorage.setItem('resume_builder_token', data.token);
                    localStorage.setItem('resume_builder_user', JSON.stringify(data.user));

                    // Change UI to logged in state
                    setTimeout(() => {
                        closeModal();
                        document.querySelector('.header-actions').innerHTML = `
                            <span style="font-weight: 500; margin-right: 1rem; display: flex; align-items: center;">Welcome, ${data.user.name.split(' ')[0]}!</span>
                            <button class="btn btn-outline" id="logoutBtn" onclick="localStorage.clear(); window.location.reload();">Log Out</button>
                        `;
                    }, 1500);
                } else {
                    authMessage.style.color = '#ff5f56'; // Red error color
                    authMessage.innerText = data.error || 'An error occurred. Please try again.';
                }
            } catch (err) {
                console.error(err);
                authMessage.style.color = '#ff5f56';
                authMessage.innerText = 'Unable to connect to the server. Make sure the Node.js backend is running.';
            } finally {
                authSubmitBtn.disabled = false;
                authSubmitBtn.innerText = isLoginMode ? 'Log In' : 'Sign Up';
            }
        });
    }
});
