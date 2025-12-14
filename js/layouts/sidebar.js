// ============================================
// SIDEBAR LAYOUT FUNCTIONS
// ============================================

export function updateUserInfo(currentUser) {
    if (!currentUser) return;
    
    const userNameElements = document.querySelectorAll('#currentUserName, .user-name');
    userNameElements.forEach(el => {
        el.textContent = currentUser.fullName;
    });
    
    const greetingElement = document.getElementById('userGreeting');
    if (greetingElement) {
        const firstName = currentUser.fullName.split(' ')[0];
        greetingElement.textContent = firstName;
    }
}

export function initializeDateTime() {
    updateDateTime();
    setInterval(() => updateDateTime(), 60000);
}

function updateDateTime() {
    const now = new Date();
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    
    const currentDate = document.getElementById('currentDate');
    const currentTime = document.getElementById('currentTime');
    
    if (currentDate) {
        currentDate.textContent = now.toLocaleDateString('fr-FR', dateOptions);
    }
    
    if (currentTime) {
        currentTime.textContent = now.toLocaleTimeString('fr-FR', timeOptions);
    }
}
