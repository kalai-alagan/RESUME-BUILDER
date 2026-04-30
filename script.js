document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // SPA NAVIGATION LOGIC
    // ==========================================
    const appLanding = document.getElementById('app-landing');
    const appBuilder = document.getElementById('app-builder');
    
    function showBuilder(templateClass) {
        appLanding.style.display = 'none';
        appBuilder.style.display = 'flex'; // Use flex for builder layout
        window.scrollTo(0, 0);

        if (templateClass) {
            document.getElementById('templateSelector').value = templateClass;
            document.getElementById('resumeDocument').className = `resume-paper ${templateClass}`;
        }
    }

    function showLanding() {
        appBuilder.style.display = 'none';
        appLanding.style.display = 'block';
        window.scrollTo(0, 0);
    }

    // Attach to all "Build My Resume" or "Use Template" buttons
    document.querySelectorAll('.nav-builder-link').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const tpl = e.target.getAttribute('data-template') || 'tpl-modern';
            showBuilder(tpl);
        });
    });

    const backToHomeBtn = document.getElementById('backToHomeBtn');
    if (backToHomeBtn) {
        backToHomeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showLanding();
        });
    }

    // ==========================================
    // LANDING PAGE INTERACTIVITY
    // ==========================================
    
    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const header = document.querySelector('.header');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            header.classList.toggle('nav-active');
            const icon = mobileMenuBtn.querySelector('i');
            if (header.classList.contains('nav-active')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }

    // Smooth Scroll for Hash Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#resume' || targetId === '#cv' || targetId === '#cover-letter') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                header.classList.remove('nav-active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
                }
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer Animations
    const fadeElements = document.querySelectorAll('.step-card, .feature-list li, .template-card');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    fadeElements.forEach(el => appearOnScroll.observe(el));

    // Editor Mockup Animation
    const editorItems = document.querySelectorAll('.sidebar-item');
    let mockupIndex = 0;
    if(editorItems.length > 0) {
        setInterval(() => {
            editorItems.forEach(item => item.classList.remove('active'));
            editorItems[mockupIndex].classList.add('active');
            mockupIndex = (mockupIndex + 1) % editorItems.length;
        }, 2000);
    }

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
    if (authModal) authModal.addEventListener('click', (e) => { if (e.target === authModal) closeModal(); });

    if (authSwitchBtn) {
        authSwitchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            setAuthMode(!isLoginMode);
        });
    }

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
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const data = await response.json();

                if (response.ok) {
                    authMessage.style.color = '#27c93f';
                    authMessage.innerText = `${data.message}. Redirecting...`;
                    localStorage.setItem('resume_builder_token', data.token);
                    localStorage.setItem('resume_builder_user', JSON.stringify(data.user));

                    setTimeout(() => {
                        closeModal();
                        document.querySelector('.header-actions').innerHTML = `
                            <span style="font-weight: 500; margin-right: 1rem;">Welcome, ${data.user.name.split(' ')[0]}!</span>
                            <button class="btn btn-outline" onclick="localStorage.clear(); window.location.reload();">Log Out</button>
                        `;
                    }, 1500);
                } else {
                    authMessage.style.color = '#ff5f56';
                    authMessage.innerText = data.error || 'An error occurred. Please try again.';
                }
            } catch (err) {
                authMessage.style.color = '#ff5f56';
                authMessage.innerText = 'Unable to connect to the server. Make sure the Node.js backend is running.';
            } finally {
                authSubmitBtn.disabled = false;
                authSubmitBtn.innerText = isLoginMode ? 'Log In' : 'Sign Up';
            }
        });
    }

    // ==========================================
    // BUILDER WIZARD LOGIC
    // ==========================================
    
    // 1. Wizard Navigation
    const steps = document.querySelectorAll('.step-item');
    const sections = document.querySelectorAll('.editor-step');
    const prevBtn = document.getElementById('prevStepBtn');
    const nextBtn = document.getElementById('nextStepBtn');
    let currentStep = 1;
    const totalSteps = 5;

    function updateNav() {
        steps.forEach(step => {
            step.classList.remove('active');
            if (parseInt(step.dataset.step) === currentStep) step.classList.add('active');
        });

        sections.forEach((sec, index) => {
            sec.classList.remove('active');
            if (index + 1 === currentStep) sec.classList.add('active');
        });

        if(prevBtn && nextBtn) {
            prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-block';
            if (currentStep === totalSteps) {
                nextBtn.innerText = 'Finish & Download';
            } else {
                const nextStepName = steps[currentStep].innerText.replace(/[0-9]/g, '').trim();
                nextBtn.innerText = `Next: ${nextStepName}`;
            }
        }
    }

    steps.forEach(step => {
        step.addEventListener('click', () => {
            currentStep = parseInt(step.dataset.step);
            updateNav();
        });
    });

    if(prevBtn) prevBtn.addEventListener('click', () => { if (currentStep > 1) { currentStep--; updateNav(); } });
    if(nextBtn) nextBtn.addEventListener('click', () => { 
        if (currentStep < totalSteps) { currentStep++; updateNav(); } 
        else { downloadPDF(); } 
    });

    // 2. Simple Data Binding
    const simpleInputs = document.querySelectorAll('[data-preview]');
    simpleInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const targetId = e.target.getAttribute('data-preview');
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.innerText = e.target.value || e.target.placeholder.replace('e.g. ', '');
            }
        });
    });

    // 3. Dynamic Lists (Experience)
    const experienceList = document.getElementById('experienceList');
    const addExperienceBtn = document.getElementById('addExperienceBtn');
    const previewExperienceContainer = document.getElementById('preview-experience-container');

    window.updateExperience = function() {
        if(!experienceList) return;
        const items = experienceList.querySelectorAll('.dynamic-item');
        let html = '';
        items.forEach(item => {
            const title = item.querySelector('.exp-title').value || 'Job Title';
            const company = item.querySelector('.exp-company').value || 'Company';
            const start = item.querySelector('.exp-start').value || 'Start';
            const end = item.querySelector('.exp-end').value || 'End';
            const desc = item.querySelector('.exp-desc').value || 'Description...';

            html += `
                <div class="r-item">
                    <div class="r-item-header">
                        <span>${title}</span>
                        <span>${start} - ${end}</span>
                    </div>
                    <div class="r-item-sub">${company}</div>
                    <p class="r-text">${desc}</p>
                </div>
            `;
        });
        if(previewExperienceContainer) previewExperienceContainer.innerHTML = html;
    };

    if(addExperienceBtn) {
        addExperienceBtn.addEventListener('click', () => {
            const clone = experienceList.querySelector('.dynamic-item').cloneNode(true);
            const inputs = clone.querySelectorAll('input, textarea');
            inputs.forEach(inp => inp.value = '');
            experienceList.appendChild(clone);
            updateExperience();
        });
    }

    // 4. Dynamic Lists (Education)
    const educationList = document.getElementById('educationList');
    const addEducationBtn = document.getElementById('addEducationBtn');
    const previewEducationContainer = document.getElementById('preview-education-container');

    window.updateEducation = function() {
        if(!educationList) return;
        const items = educationList.querySelectorAll('.dynamic-item');
        let html = '';
        items.forEach(item => {
            const degree = item.querySelector('.edu-degree').value || 'Degree';
            const school = item.querySelector('.edu-school').value || 'School Name';
            const year = item.querySelector('.edu-year').value || 'Year';

            html += `
                <div class="r-item">
                    <div class="r-item-header">
                        <span>${degree}</span>
                        <span>${year}</span>
                    </div>
                    <div class="r-item-sub">${school}</div>
                </div>
            `;
        });
        if(previewEducationContainer) previewEducationContainer.innerHTML = html;
    };

    if(addEducationBtn) {
        addEducationBtn.addEventListener('click', () => {
            const clone = educationList.querySelector('.dynamic-item').cloneNode(true);
            const inputs = clone.querySelectorAll('input');
            inputs.forEach(inp => inp.value = '');
            educationList.appendChild(clone);
            updateEducation();
        });
    }

    // 5. Skills
    const skillsText = document.getElementById('skillsText');
    const previewSkillsContainer = document.getElementById('preview-skills-container');

    window.updateSkills = function() {
        if(!skillsText || !previewSkillsContainer) return;
        const skills = skillsText.value.split(',').map(s => s.trim()).filter(s => s);
        if (skills.length === 0) {
            previewSkillsContainer.innerHTML = '<span class="r-skill-tag">Skill 1</span><span class="r-skill-tag">Skill 2</span>';
            return;
        }
        
        let html = '';
        skills.forEach(skill => {
            html += `<span class="r-skill-tag">${skill}</span>`;
        });
        previewSkillsContainer.innerHTML = html;
    };

    // 6. Template Selection
    const templateSelector = document.getElementById('templateSelector');
    const resumeDocument = document.getElementById('resumeDocument');

    if(templateSelector) {
        templateSelector.addEventListener('change', (e) => {
            resumeDocument.className = `resume-paper ${e.target.value}`;
        });
    }

    // 7. Download PDF Action
    const downloadBtn = document.getElementById('downloadBtn');
    function downloadPDF() {
        const element = document.getElementById('resumeDocument');
        element.style.transform = 'scale(1)'; // Remove scaling
        
        const opt = {
            margin:       0,
            filename:     'My_Professional_Resume.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            element.style.transform = 'scale(0.9)'; // Restore scale
        });
    }

    if(downloadBtn) downloadBtn.addEventListener('click', downloadPDF);

    // Initial load
    updateExperience();
    updateEducation();
    if(window.updateSkills) window.updateSkills();
});
