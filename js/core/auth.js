// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

import { showFormError, showToast, validateEmail } from './utils.js';

export function setupAuthEvents(app) {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', () => switchAuthTab('login'));
        registerTab.addEventListener('click', () => switchAuthTab('register'));
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLogin(app);
        });
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleRegister(app);
        });
    }
    
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', (e) => {
            const input = e.target.closest('.password-input').querySelector('input');
            const icon = e.target.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

export function switchAuthTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        registerForm.style.display = 'block';
        loginForm.style.display = 'none';
    }
}

export async function handleLogin(app) {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        showFormError('loginUsernameError', 'Le nom d\'utilisateur est requis');
        showFormError('loginPasswordError', 'Le mot de passe est requis');
        return;
    }
    
    showToast('Connexion en cours...', '', 'info');
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = JSON.parse(localStorage.getItem('geofleete_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
        showToast('Erreur de connexion', 'Nom d\'utilisateur ou mot de passe incorrect', 'error');
        return;
    }
    
    app.currentUser = user;
    localStorage.setItem('geofleete_current_user', JSON.stringify(user));
    
    showToast('Connexion réussie', `Bienvenue ${user.fullName} !`, 'success');
    app.showDashboard();
}

export async function handleRegister(app) {
    const fullName = document.getElementById('registerFullName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const company = document.getElementById('registerCompany').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const acceptTerms = document.getElementById('acceptTerms').checked;
    
    let isValid = true;
    
    if (!fullName) {
        showFormError('registerFullNameError', 'Le nom complet est requis');
        isValid = false;
    }
    
    if (!email || !validateEmail(email)) {
        showFormError('registerEmailError', 'Adresse email invalide');
        isValid = false;
    }
    
    if (!company) {
        showFormError('registerCompanyError', 'Le nom de la société est requis');
        isValid = false;
    }
    
    if (password.length < 8) {
        showFormError('registerPasswordError', 'Le mot de passe doit contenir au moins 8 caractères');
        isValid = false;
    }
    
    if (password !== confirmPassword) {
        showFormError('registerConfirmPasswordError', 'Les mots de passe ne correspondent pas');
        isValid = false;
    }
    
    if (!acceptTerms) {
        showFormError('termsError', 'Vous devez accepter les conditions d\'utilisation');
        isValid = false;
    }
    
    if (!isValid) return;
    
    showToast('Création du compte en cours...', '', 'info');
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = JSON.parse(localStorage.getItem('geofleete_users') || '[]');
    const username = email.split('@')[0];
    
    const newUser = {
        id: users.length + 1,
        username,
        email,
        fullName,
        company,
        password,
        role: 'user'
    };
    
    users.push(newUser);
    localStorage.setItem('geofleete_users', JSON.stringify(users));
    
    showToast('Inscription réussie', 'Votre compte a été créé avec succès', 'success');
    switchAuthTab('login');
    
    document.getElementById('loginUsername').value = username;
    document.getElementById('loginPassword').value = '';
}

export function checkAuthState(app) {
    const userData = localStorage.getItem('geofleete_current_user');
    
    if (userData) {
        try {
            app.currentUser = JSON.parse(userData);
            app.showDashboard();
            return;
        } catch (error) {
            console.warn('Session invalide:', error);
        }
    }
    
    app.showAuth();
}

export function showAuth() {
    document.getElementById('authSection').style.display = 'block';
    document.getElementById('appSection').style.display = 'none';
}

export function showDashboard(app) {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('appSection').style.display = 'flex';
    
    app.updateUserInfo();
    app.initializeDashboard();
}

export function handleLogout(app) {
    localStorage.removeItem('geofleete_current_user');
    app.currentUser = null;
    showAuth();
    showToast('Déconnexion', 'Vous avez été déconnecté avec succès', 'info');
}
