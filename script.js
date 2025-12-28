// Typing effect for name
const typingName = document.getElementById('typing-name');
const nameText = 'Evan Andeta';
let index = 0;

function typeWriter() {
    if (index < nameText.length) {
        typingName.textContent += nameText.charAt(index);
        index++;
        setTimeout(typeWriter, 150);
    }
}

typeWriter();

// Dark mode toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Restore theme from localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (darkModeToggle) {
        darkModeToggle.textContent = '☀️';
        darkModeToggle.setAttribute('aria-pressed', 'true');
    }
} else {
    if (darkModeToggle) darkModeToggle.setAttribute('aria-pressed', 'false');
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        darkModeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// Particle background
const particlesContainer = document.createElement('div');
particlesContainer.id = 'particles';
document.body.appendChild(particlesContainer);

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = Math.random() * 10 + 5 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = Math.random() > 0.5 ? '#ff6b6b' : '#4ecdc4';
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    particle.style.animationDuration = Math.random() * 10 + 10 + 's';
    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 20000);
}

setInterval(createParticle, 300);

// Back-to-Top button behavior (element is in HTML)
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) backToTop.classList.add('show');
        else backToTop.classList.remove('show');
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    backToTop.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            backToTop.click();
        }
    });
}

// Contact form submission (Formspree optional)
// To enable server submission, set `FORM_ENDPOINT` to your Formspree endpoint
// e.g. https://formspree.io/f/yourFormId
const FORM_ENDPOINT = 'https://formspree.io/f/xojqwbpq'; // <-- set this value to enable POST to Formspree

const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const contactSubmit = document.getElementById('contact-submit');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // basic validation
        const name = document.getElementById('contact-name');
        const email = document.getElementById('contact-email');
        const message = document.getElementById('contact-message');
        const consent = document.getElementById('contact-consent');

        if (!name.value || !email.value || !message.value || !consent.checked) {
            contactStatus.textContent = 'Please complete all required fields and consent.';
            contactStatus.style.color = '#ffcccb';
            return;
        }

        contactSubmit.disabled = true;
        contactStatus.textContent = 'Sending...';
        contactStatus.style.color = '#fff';

        const formData = {
            name: name.value,
            _replyto: email.value,
            message: message.value
        };

        try {
            if (FORM_ENDPOINT) {
                const res = await fetch(FORM_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (res.ok) {
                    contactStatus.textContent = 'Message sent — thank you!';
                    contactStatus.style.color = '#bfffcf';
                    contactForm.reset();
                } else {
                    const data = await res.json().catch(() => ({}));
                    throw new Error(data.error || 'Submission failed');
                }
            } else {
                // Fallback to mailto if no endpoint configured
                const subject = encodeURIComponent('Portfolio contact from ' + name.value);
                const body = encodeURIComponent(message.value + '\n\n— ' + name.value + ' (' + email.value + ')');
                window.location.href = `mailto:evan.andeta@example.com?subject=${subject}&body=${body}`;
                contactStatus.textContent = 'Opening your email client...';
                contactStatus.style.color = '#bfffcf';
                contactForm.reset();
            }
        } catch (err) {
            contactStatus.textContent = 'Failed to send message. Please try again later.';
            contactStatus.style.color = '#ffb3b3';
            console.error('Contact form error:', err);
        } finally {
            contactSubmit.disabled = false;
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add some basic animation on scroll (optional enhancement)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Animate skill bars when they enter viewport
const skillBars = document.querySelectorAll('.skill');
if (skillBars.length) {
    const skillObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const percent = el.getAttribute('data-percent') || '0';
                const fill = el.querySelector('.skill-fill');
                const percentLabel = el.querySelector('.skill-percent');
                if (fill) fill.style.width = percent + '%';
                if (percentLabel) percentLabel.textContent = percent + '%';
                obs.unobserve(el);
            }
        });
    }, { threshold: 0.2 });

    skillBars.forEach(s => skillObserver.observe(s));
}

// Skill admin UI: edit percent and years, persist to localStorage
const editSkillsBtn = document.getElementById('edit-skills-btn');
const skillAdmin = document.getElementById('skill-admin');

function getStoredSkills() {
    try { return JSON.parse(localStorage.getItem('skillsData') || 'null'); }
    catch (e) { return null; }
}

function storeSkills(data) {
    localStorage.setItem('skillsData', JSON.stringify(data));
}

function readCurrentSkillsFromDOM() {
    const arr = [];
    document.querySelectorAll('.skill').forEach(el => {
        const nameEl = el.querySelector('.skill-name');
        const percent = parseInt(el.getAttribute('data-percent')) || 0;
        const years = parseInt(nameEl?.getAttribute('data-years')) || 1;
        const name = nameEl ? nameEl.textContent.trim() : 'Skill';
        arr.push({ name, percent, years });
    });
    return arr;
}

function applySkillsData(skills) {
    document.querySelectorAll('.skill').forEach(el => {
        const nameEl = el.querySelector('.skill-name');
        const percentEl = el.querySelector('.skill-percent');
        const fill = el.querySelector('.skill-fill');
        const name = nameEl ? nameEl.textContent.trim() : null;
        const s = skills.find(x => x.name === name) || null;
        if (s) {
            el.setAttribute('data-percent', s.percent);
            if (percentEl) percentEl.textContent = s.percent + '%';
            if (fill) fill.style.width = s.percent + '%';
            if (nameEl) {
                nameEl.setAttribute('data-years', s.years);
                nameEl.setAttribute('title', s.years + ' years experience');
            }
        }
    });
}

// Initialize from storage if present
const stored = getStoredSkills();
if (stored && stored.length) applySkillsData(stored);

function buildAdminForm() {
    if (!skillAdmin) return;
    skillAdmin.innerHTML = '';
    const form = document.createElement('form');
    form.id = 'skill-admin-form';
    form.className = 'skill-admin-form';

    const skills = readCurrentSkillsFromDOM();
    skills.forEach((s, idx) => {
        const row = document.createElement('div');
        row.className = 'admin-row';

        const label = document.createElement('label');
        label.textContent = s.name;
        label.htmlFor = `skill-percent-${idx}`;

        const percentInput = document.createElement('input');
        percentInput.type = 'number';
        percentInput.min = '0';
        percentInput.max = '100';
        percentInput.value = s.percent;
        percentInput.id = `skill-percent-${idx}`;
        percentInput.name = `percent-${idx}`;

        const yearsInput = document.createElement('input');
        yearsInput.type = 'number';
        yearsInput.min = '0';
        yearsInput.max = '50';
        yearsInput.value = s.years || 1;
        yearsInput.id = `skill-years-${idx}`;
        yearsInput.name = `years-${idx}`;

        const wrapper = document.createElement('div');
        wrapper.className = 'admin-controls';
        wrapper.appendChild(percentInput);
        wrapper.appendChild(yearsInput);

        row.appendChild(label);
        row.appendChild(wrapper);
        form.appendChild(row);
    });

    const actions = document.createElement('div');
    actions.className = 'admin-actions';
    const save = document.createElement('button');
    save.type = 'submit';
    save.textContent = 'Save';
    save.className = 'small-btn primary';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = 'Cancel';
    cancel.className = 'small-btn';
    cancel.addEventListener('click', () => { closeAdmin(); });

    actions.appendChild(save);
    actions.appendChild(cancel);
    form.appendChild(actions);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const newData = [];
        const rows = Array.from(form.querySelectorAll('.admin-row'));
        rows.forEach((row, i) => {
            const name = row.querySelector('label').textContent.trim();
            const percent = parseInt(row.querySelector(`#skill-percent-${i}`).value) || 0;
            const years = parseInt(row.querySelector(`#skill-years-${i}`).value) || 0;
            newData.push({ name, percent, years });
        });
        storeSkills(newData);
        applySkillsData(newData);
        closeAdmin();
    });

    skillAdmin.appendChild(form);
}

    // export/import controls
    const extraControls = document.createElement('div');
    extraControls.className = 'admin-extra-controls';

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'small-btn';
    exportBtn.textContent = 'Export JSON';
    exportBtn.addEventListener('click', () => {
        const data = readCurrentSkillsFromDOM();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'skills.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });

    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'small-btn';
    importBtn.textContent = 'Import JSON';

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'application/json';
    fileInput.style.display = 'none';
    fileInput.addEventListener('change', (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(reader.result);
                if (!Array.isArray(parsed)) throw new Error('Invalid format');
                const valid = parsed.every(item => typeof item.name === 'string' && typeof item.percent !== 'undefined');
                if (!valid) throw new Error('Invalid items');

                // Ask for confirmation before overwriting existing skills
                const confirmMsg = 'Importing this file will overwrite your current skills. Do you want to continue?';
                const proceed = confirm(confirmMsg);
                if (!proceed) {
                    alert('Import cancelled.');
                    return;
                }

                storeSkills(parsed);
                applySkillsData(parsed);
                alert('Skills imported successfully.');
                closeAdmin();
            } catch (err) {
                alert('Failed to import JSON: ' + err.message);
            }
        };
        reader.readAsText(f);
    });

    importBtn.addEventListener('click', () => fileInput.click());

    extraControls.appendChild(exportBtn);
    extraControls.appendChild(importBtn);
    skillAdmin.appendChild(extraControls);
    skillAdmin.appendChild(fileInput);

    // allow setting new passphrase within admin
    const passRow = document.createElement('div');
    passRow.className = 'admin-row';
    const passLabel = document.createElement('label');
    passLabel.textContent = 'Set new admin passphrase (optional)';
    passLabel.htmlFor = 'skill-passphrase-new';
    const passInput = document.createElement('input');
    passInput.type = 'password';
    passInput.id = 'skill-passphrase-new';
    passInput.placeholder = 'Leave empty to keep current';
    passInput.className = 'admin-pass-input';
    const passWrap = document.createElement('div');
    passWrap.className = 'admin-controls';
    passWrap.appendChild(passInput);
    passRow.appendChild(passLabel);
    passRow.appendChild(passWrap);
    skillAdmin.insertBefore(passRow, skillAdmin.firstChild);

    // When saving, set new passphrase if provided
    const adminForm = skillAdmin.querySelector('#skill-admin-form');
    if (adminForm) {
        adminForm.addEventListener('submit', (e) => {
            const newPass = document.getElementById('skill-passphrase-new');
            if (newPass && newPass.value) {
                localStorage.setItem('skillAdminPassphrase', newPass.value);
            }
        }, { once: true });
    }

function openAdmin() {
    if (!skillAdmin || !editSkillsBtn) return;
    buildAdminForm();
    skillAdmin.hidden = false;
    skillAdmin.setAttribute('aria-hidden', 'false');
    editSkillsBtn.setAttribute('aria-expanded', 'true');
}

function closeAdmin() {
    if (!skillAdmin || !editSkillsBtn) return;
    skillAdmin.hidden = true;
    skillAdmin.setAttribute('aria-hidden', 'true');
    editSkillsBtn.setAttribute('aria-expanded', 'false');
    skillAdmin.innerHTML = '';
}

if (editSkillsBtn) {
    editSkillsBtn.addEventListener('click', () => {
        // simple passphrase prompt before opening admin
        const storedPass = localStorage.getItem('skillAdminPassphrase') || 'admin123';
        const attempt = prompt('Enter admin passphrase:');
        if (attempt === null) return; // user cancelled
        if (attempt === storedPass) {
            if (skillAdmin && skillAdmin.hidden) openAdmin();
            else closeAdmin();
        } else {
            alert('Incorrect passphrase.');
        }
    });
}
