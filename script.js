// =========================================
// 1. MOBILE NAVIGATION & ACTIVE SECTION LINK
// =========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('open');
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('active');
        if (mobileMenuBtn) mobileMenuBtn.classList.remove('open');
    });
});

// =========================================
// 2. PRESENTATION SCROLL REVEALS, SWEEP & PROGRESS
// =========================================
const scrollProgress = document.getElementById('scroll-progress');
const revealItems = document.querySelectorAll('.reveal-item');
const sections = document.querySelectorAll('section[id]');

function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressPercent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (scrollProgress) {
        scrollProgress.style.width = `${progressPercent}%`;
    }

    let currentSectionId = 'home';
    sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        const height = sec.offsetHeight;
        if (scrollTop >= top && scrollTop < top + height) {
            currentSectionId = sec.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active-link', href === `#${currentSectionId}`);
    });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionSweepObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('sweep-active');
                sectionSweepObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
);

sections.forEach((sec) => {
    if (sec.id !== 'home') {
        sectionSweepObserver.observe(sec);
    }
});

// =========================================
// 3. CREATIVE WELCOME POP-UP MODAL
// =========================================
const welcomeModal = document.getElementById('welcome-modal');
const closeWelcomeBtn = document.getElementById('close-welcome-btn');
const continueExploreBtn = document.getElementById('continue-explore-btn');
const reopenWelcomeBtn = document.getElementById('reopen-welcome-btn');

function openWelcomeModal() {
    if (welcomeModal) welcomeModal.classList.add('open');
}

function closeWelcomeModal() {
    if (welcomeModal) welcomeModal.classList.remove('open');
    sessionStorage.setItem('apexWelcomeSeen', 'true');
}

if (!sessionStorage.getItem('apexWelcomeSeen')) {
    window.addEventListener('DOMContentLoaded', () => {
        setTimeout(openWelcomeModal, 350);
    });
}

if (closeWelcomeBtn) closeWelcomeBtn.addEventListener('click', closeWelcomeModal);
if (continueExploreBtn) continueExploreBtn.addEventListener('click', closeWelcomeModal);
if (reopenWelcomeBtn) reopenWelcomeBtn.addEventListener('click', openWelcomeModal);

if (welcomeModal) {
    welcomeModal.addEventListener('click', (e) => {
        if (e.target === welcomeModal) {
            closeWelcomeModal();
        }
    });
}

// =========================================
// 4. SIGN IN / CREATE ACCOUNT WITH HUMAN CHECK
// =========================================
const authModal = document.getElementById('auth-modal');
const authModalTitle = document.getElementById('auth-modal-title');
const profileTriggerBtn = document.getElementById('profile-trigger-btn');
const profileBtnLabel = document.getElementById('profile-btn-label');
const closeAuthBtn = document.getElementById('close-auth-btn');

const authFormsContainer = document.getElementById('auth-forms-container');
const authProfileView = document.getElementById('auth-profile-view');

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const switchToCreateBtn = document.getElementById('switch-to-create-btn');
const switchToLoginBtn = document.getElementById('switch-to-login-btn');

const humanQuestionEl = document.getElementById('human-question');
const humanAnswerInput = document.getElementById('human-answer');
const refreshChallengeBtn = document.getElementById('refresh-challenge-btn');
const humanErrorMsg = document.getElementById('human-error-msg');

const forgotPasswordBtn = document.getElementById('forgot-password-btn');
const forgotPasswordNote = document.getElementById('forgot-password-note');

const signupLoginIdInput = document.getElementById('signup-login-id');
const signupPasswordInput = document.getElementById('signup-password');
const signupConfirmPasswordInput = document.getElementById('signup-confirm-password');
const signupErrorMsg = document.getElementById('signup-error-msg');

const ruleLen = document.getElementById('rule-len');
const ruleUpper = document.getElementById('rule-upper');
const ruleLower = document.getElementById('rule-lower');
const ruleNum = document.getElementById('rule-num');
const ruleSym = document.getElementById('rule-sym');

const googleAuthBtn = document.getElementById('google-auth-btn');
const facebookAuthBtn = document.getElementById('facebook-auth-btn');
const googleSignupBtn = document.getElementById('google-signup-btn');
const facebookSignupBtn = document.getElementById('facebook-signup-btn');

const profileInitials = document.getElementById('profile-initials');
const profileDisplayName = document.getElementById('profile-display-name');
const profileDisplayMethod = document.getElementById('profile-display-method');
const profileDisplayId = document.getElementById('profile-display-id');
const goToEnquiryBtn = document.getElementById('go-to-enquiry-btn');
const logoutBtn = document.getElementById('logout-btn');

const enquiryPortalBadge = document.getElementById('enquiry-portal-badge');
const signedInBanner = document.getElementById('signed-in-banner');
const formUserName = document.getElementById('form-user-name');
const switchAccountBtn = document.getElementById('switch-account-btn');

let expectedHumanAnswer = 12;
let pendingEnquirySubmission = false;

function generateHumanChallenge() {
    const a = Math.floor(Math.random() * 9) + 2;
    const b = Math.floor(Math.random() * 9) + 1;
    expectedHumanAnswer = a + b;
    if (humanQuestionEl) {
        humanQuestionEl.textContent = `${a} + ${b} = ?`;
    }
    if (humanAnswerInput) {
        humanAnswerInput.value = '';
    }
    if (humanErrorMsg) {
        humanErrorMsg.textContent = '';
    }
}

function checkPasswordStrength(pw) {
    const checks = {
        len: pw.length >= 8,
        upper: /[A-Z]/.test(pw),
        lower: /[a-z]/.test(pw),
        num: /[0-9]/.test(pw),
        sym: /[^A-Za-z0-9]/.test(pw)
    };

    if (ruleLen) ruleLen.classList.toggle('valid', checks.len);
    if (ruleUpper) ruleUpper.classList.toggle('valid', checks.upper);
    if (ruleLower) ruleLower.classList.toggle('valid', checks.lower);
    if (ruleNum) ruleNum.classList.toggle('valid', checks.num);
    if (ruleSym) ruleSym.classList.toggle('valid', checks.sym);

    return checks.len && checks.upper && checks.lower && checks.num && checks.sym;
}

if (signupPasswordInput) {
    signupPasswordInput.addEventListener('input', () => {
        checkPasswordStrength(signupPasswordInput.value);
        if (signupErrorMsg) signupErrorMsg.textContent = '';
    });
}

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem('apexCurrentUser'));
    } catch {
        return null;
    }
}

function getInitials(name) {
    const parts = (name || 'AP').trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase() || 'AP';
}

function syncAuthUI() {
    const user = getCurrentUser();
    const studentNameInput = document.getElementById('student-name');

    if (user) {
        if (profileTriggerBtn) profileTriggerBtn.classList.add('logged-in');
        if (profileBtnLabel) profileBtnLabel.textContent = user.name.split(' ')[0];

        if (enquiryPortalBadge) {
            enquiryPortalBadge.textContent = 'Signed In';
            enquiryPortalBadge.classList.remove('locked');
            enquiryPortalBadge.classList.add('unlocked');
        }

        if (signedInBanner) signedInBanner.classList.remove('hidden');
        if (formUserName) formUserName.textContent = `${user.name} (${user.method})`;

        if (studentNameInput && !studentNameInput.value.trim()) {
            studentNameInput.value = user.name;
        }

        if (authFormsContainer) authFormsContainer.classList.add('hidden');
        if (authProfileView) authProfileView.classList.remove('hidden');
        if (authModalTitle) authModalTitle.textContent = 'MY ACCOUNT';

        if (profileInitials) profileInitials.textContent = getInitials(user.name);
        if (profileDisplayName) profileDisplayName.textContent = user.name;
        if (profileDisplayMethod) profileDisplayMethod.textContent = user.method;
        if (profileDisplayId) profileDisplayId.textContent = user.id;
    } else {
        if (profileTriggerBtn) profileTriggerBtn.classList.remove('logged-in');
        if (profileBtnLabel) profileBtnLabel.textContent = 'Sign In';

        if (enquiryPortalBadge) {
            enquiryPortalBadge.textContent = 'Human Check Required';
            enquiryPortalBadge.classList.remove('unlocked');
            enquiryPortalBadge.classList.add('locked');
        }

        if (signedInBanner) signedInBanner.classList.add('hidden');
        if (authFormsContainer) authFormsContainer.classList.remove('hidden');
        if (authProfileView) authProfileView.classList.add('hidden');
        showLoginView();
    }
}

function showLoginView() {
    if (authModalTitle) authModalTitle.textContent = 'SIGN IN';
    if (loginForm) loginForm.classList.remove('hidden');
    if (signupForm) signupForm.classList.add('hidden');
    if (forgotPasswordNote) forgotPasswordNote.textContent = '';
    generateHumanChallenge();
}

function showCreateAccountView() {
    if (authModalTitle) authModalTitle.textContent = 'CREATE AN ACCOUNT';
    if (loginForm) loginForm.classList.add('hidden');
    if (signupForm) signupForm.classList.remove('hidden');
    if (signupErrorMsg) signupErrorMsg.textContent = '';
    if (signupPasswordInput) checkPasswordStrength(signupPasswordInput.value);
}

function openAuthModal(mode = 'login') {
    syncAuthUI();
    if (!getCurrentUser()) {
        if (mode === 'signup') {
            showCreateAccountView();
        } else {
            showLoginView();
        }
    } else {
        showLoginView();
    }
    if (authModal) authModal.classList.add('open');
}

function closeAuthModal() {
    pendingEnquirySubmission = false;
    if (authModal) authModal.classList.remove('open');
}

function completeSignIn(name, id, method) {
    const cleanName = name.trim() || 'APEX Learner';
    const userObj = { name: cleanName, id: id.trim() || 'learner@apexcoaching.in', method };
    localStorage.setItem('apexCurrentUser', JSON.stringify(userObj));
    syncAuthUI();
    if (authModal) authModal.classList.remove('open');

    if (pendingEnquirySubmission) {
        pendingEnquirySubmission = false;
        submitEnquiryPayload();
    }
}

if (profileTriggerBtn) {
    profileTriggerBtn.addEventListener('click', () => {
        pendingEnquirySubmission = false;
        openAuthModal('login');
    });
}

if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeAuthModal);

if (authModal) {
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });
}

if (switchToCreateBtn) switchToCreateBtn.addEventListener('click', showCreateAccountView);
if (switchToLoginBtn) switchToLoginBtn.addEventListener('click', showLoginView);
if (refreshChallengeBtn) refreshChallengeBtn.addEventListener('click', generateHumanChallenge);

if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', () => {
        const enteredId = document.getElementById('login-email')?.value.trim() || '';
        if (forgotPasswordNote) {
            forgotPasswordNote.textContent = enteredId
                ? `Password recovery instructions are sent to ${enteredId} once backend email service is connected.`
                : 'Enter your Email or Login ID above to request password recovery.';
        }
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const loginId = document.getElementById('login-email')?.value.trim() || '';
        const userAnswer = Number(humanAnswerInput?.value);

        if (!loginId) {
            if (humanErrorMsg) humanErrorMsg.textContent = 'Please enter your Email or Login ID.';
            return;
        }

        if (Number.isNaN(userAnswer) || userAnswer !== expectedHumanAnswer) {
            if (humanErrorMsg) humanErrorMsg.textContent = 'Incorrect human verification answer. Please try again.';
            generateHumanChallenge();
            return;
        }

        if (humanErrorMsg) humanErrorMsg.textContent = '';
        const derivedName = loginId.includes('@') ? loginId.split('@')[0].replace(/[._-]+/g, ' ') : loginId;
        completeSignIn(derivedName, loginId, 'Account Login');
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const loginId = signupLoginIdInput?.value.trim() || '';
        const pw = signupPasswordInput?.value || '';
        const confirmPw = signupConfirmPasswordInput?.value || '';

        if (!loginId) {
            if (signupErrorMsg) signupErrorMsg.textContent = 'Please enter an Email or Login ID.';
            return;
        }

        if (!checkPasswordStrength(pw)) {
            if (signupErrorMsg) signupErrorMsg.textContent = 'Please meet all strong password requirements listed above.';
            return;
        }

        if (pw !== confirmPw) {
            if (signupErrorMsg) signupErrorMsg.textContent = 'Passwords do not match.';
            return;
        }

        if (signupErrorMsg) signupErrorMsg.textContent = '';
        const derivedName = loginId.includes('@') ? loginId.split('@')[0].replace(/[._-]+/g, ' ') : loginId;
        completeSignIn(derivedName, loginId, 'New Account');
    });
}

function handleSocialAuth(provider) {
    const msgTarget = signupForm && !signupForm.classList.contains('hidden') ? signupErrorMsg : humanErrorMsg;
    if (msgTarget) {
        msgTarget.textContent = `${provider} login is not connected yet. Please sign in using your Email/Login ID and complete the human verification below.`;
    }
}

if (googleAuthBtn) googleAuthBtn.addEventListener('click', () => handleSocialAuth('Google'));
if (facebookAuthBtn) facebookAuthBtn.addEventListener('click', () => handleSocialAuth('Facebook'));
if (googleSignupBtn) googleSignupBtn.addEventListener('click', () => handleSocialAuth('Google'));
if (facebookSignupBtn) facebookSignupBtn.addEventListener('click', () => handleSocialAuth('Facebook'));

if (goToEnquiryBtn) {
    goToEnquiryBtn.addEventListener('click', () => {
        pendingEnquirySubmission = false;
        if (authModal) authModal.classList.remove('open');
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('apexCurrentUser');
        pendingEnquirySubmission = false;
        syncAuthUI();
        if (authModal) authModal.classList.remove('open');
    });
}

if (switchAccountBtn) {
    switchAccountBtn.addEventListener('click', () => {
        pendingEnquirySubmission = false;
        openAuthModal('login');
    });
}

syncAuthUI();

// =========================================
// 5. FACULTY QUICK-SELECT IN ENQUIRY FORM
// =========================================
const subjectSelect = document.getElementById('student-subject');
const facultyBtns = document.querySelectorAll('.faculty-contact-btn');

facultyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.faculty-card');
        const deptText = card ? card.querySelector('.faculty-dept').textContent : '';
        if (!subjectSelect) return;
        if (deptText.includes('Physics')) subjectSelect.value = 'Physics';
        else if (deptText.includes('Chemistry')) subjectSelect.value = 'Chemistry';
        else if (deptText.includes('Mathematics')) subjectSelect.value = 'Mathematics';
        else if (deptText.includes('Biology')) subjectSelect.value = 'Biology';
    });
});

// =========================================
// 6. ENQUIRY FORM SUBMISSION (COMPULSORY HUMAN CHECK)
// =========================================
const enquiryForm = document.getElementById('enquiry-form');
const formFeedback = document.getElementById('form-feedback');
const GOOGLE_SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyJz-sSu-4FtpHzNFRlkaq6Ejv7MVET9LPib_9V8tcOuVPaiBRUAVwQdeakAIEXVM8/exec';

async function submitEnquiryPayload() {
    const name = document.getElementById('student-name')?.value.trim() || '';
    const studentClass = document.getElementById('student-class')?.value || '';
    const board = document.getElementById('student-board')?.value || '';
    const subject = document.getElementById('student-subject')?.value || '';
    const phone = document.getElementById('student-phone')?.value.trim() || '';
    const query = document.getElementById('student-query')?.value.trim() || '';
    const user = getCurrentUser();

    if (!name || !studentClass || !board || !subject || !phone) {
        if (formFeedback) {
            formFeedback.textContent = 'Please fill in all required fields before submitting.';
            formFeedback.className = 'form-feedback error';
        }
        return;
    }

    const payload = {
        studentName: name,
        phone,
        classGrade: studentClass,
        board,
        subject,
        query,
        signedInAccount: user ? user.id : 'guest',
        authMethod: user ? user.method : 'None'
    };

    const savedEnquiries = JSON.parse(localStorage.getItem('apexEnquiries') || '[]');
    savedEnquiries.push({
        ...payload,
        submittedAt: new Date().toISOString()
    });
    localStorage.setItem('apexEnquiries', JSON.stringify(savedEnquiries));

    if (formFeedback) {
        formFeedback.textContent = 'Sending your enquiry...';
        formFeedback.className = 'form-feedback';
    }

    try {
        await fetch(GOOGLE_SHEET_WEB_APP_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(payload)
        });

        if (formFeedback) {
            formFeedback.innerHTML = `Thank you, <strong>${name}</strong>! Your enquiry for <strong>${subject}</strong> (${studentClass}, ${board}) has been recorded under <strong>${user ? user.name : 'your account'}</strong>. Our Barasat centre (PFGH+7XJ, Helabattala, Noapara) will reach out on <strong>${phone}</strong>.`;
            formFeedback.className = 'form-feedback success';
        }
        if (enquiryForm) enquiryForm.reset();
        if (user && document.getElementById('student-name')) {
            document.getElementById('student-name').value = user.name;
        }
    } catch (error) {
        if (formFeedback) {
            formFeedback.textContent = 'Enquiry saved locally, but network sync failed. Please try again.';
            formFeedback.className = 'form-feedback error';
        }
    }
}

if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('student-name')?.value.trim() || '';
        const studentClass = document.getElementById('student-class')?.value || '';
        const board = document.getElementById('student-board')?.value || '';
        const subject = document.getElementById('student-subject')?.value || '';
        const phone = document.getElementById('student-phone')?.value.trim() || '';

        if (!name || !studentClass || !board || !subject || !phone) {
            if (formFeedback) {
                formFeedback.textContent = 'Please fill in all required fields before submitting.';
                formFeedback.className = 'form-feedback error';
            }
            return;
        }

        pendingEnquirySubmission = true;
        openAuthModal('login');
    });
}

// =========================================
// 7. GALLERY COLLAGE LIGHTBOX
// =========================================
const collageTiles = Array.from(document.querySelectorAll('.collage-tile'));
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.get
