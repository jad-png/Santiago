// ============================================
// NOTES PAGE FUNCTIONS - Admin Notes Widget
// ============================================

import { showToast } from '../core/utils.js';

const NOTES_STORAGE_KEY = 'adminNotes';
const NOTES_TIMESTAMP_KEY = 'adminNotesTimestamp';

let autoSaveTimer = null;

export function loadNotes() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    const notesHTML = `
        <div class="notes-container">
            <div class="notes-header">
                <div class="notes-title-section">
                    <h2 class="notes-title">
                        <i class="fas fa-sticky-note"></i> Notes Admin
                    </h2>
                </div>
                <div class="notes-actions">
                    <button class="btn btn-success" id="saveNotesBtn" title="Enregistrer les notes">
                        <i class="fas fa-save"></i> Enregistrer
                    </button>
                    <button class="btn btn-secondary" id="clearNotesBtn" title="Effacer les notes">
                        <i class="fas fa-trash"></i> Effacer
                    </button>
                </div>
            </div>

            <div class="notes-editor">
                <textarea 
                    id="notesTextarea" 
                    class="notes-textarea"
                    placeholder="Écrivez vos notes ici... Les modifications sont sauvegardées automatiquement."
                ></textarea>
            </div>

            <div class="notes-footer">
                <div class="notes-stats">
                    <span class="stat-item">
                        <i class="fas fa-align-left"></i>
                        <span>Caractères: <strong id="charCount">0</strong></span>
                    </span>
                    <span class="stat-item">
                        <i class="fas fa-list"></i>
                        <span>Lignes: <strong id="lineCount">0</strong></span>
                    </span>
                    <span class="stat-item">
                        <i class="fas fa-clock"></i>
                        <span>Dernière mise à jour: <strong id="lastSaved">Jamais</strong></span>
                    </span>
                </div>
                <div class="notes-status">
                    <span id="saveStatus" class="status-indicator">Prêt</span>
                </div>
            </div>
        </div>
    `;

    // Clear content area and inject notes view
    contentArea.innerHTML = notesHTML;

    // Load notes data and setup events
    loadNotesContent();
    setupNotesEvents();
}

function loadNotesContent() {
    const textarea = document.getElementById('notesTextarea');
    if (!textarea) return;

    // Load notes from localStorage
    const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY) || '';
    textarea.value = savedNotes;

    // Update stats
    updateNotesStats();

    // Load and display last saved timestamp
    const timestamp = localStorage.getItem(NOTES_TIMESTAMP_KEY);
    if (timestamp) {
        const date = new Date(parseInt(timestamp));
        const lastSaved = document.getElementById('lastSaved');
        if (lastSaved) {
            lastSaved.textContent = formatDateTime(date);
        }
    }
}

function setupNotesEvents() {
    const textarea = document.getElementById('notesTextarea');
    const saveBtn = document.getElementById('saveNotesBtn');
    const clearBtn = document.getElementById('clearNotesBtn');
    const saveStatus = document.getElementById('saveStatus');

    // Save button click
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            saveNotes(textarea);
        });
    }

    // Clear button click
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Êtes-vous sûr de vouloir effacer toutes les notes?')) {
                textarea.value = '';
                clearNotes();
                updateNotesStats();
                showToast('Notes effacées', 'success');
            }
        });
    }

    // Auto-save on text input
    if (textarea) {
        textarea.addEventListener('input', () => {
            // Update stats in real-time
            updateNotesStats();

            // Clear existing timer
            if (autoSaveTimer) {
                clearTimeout(autoSaveTimer);
            }

            // Show "saving" status
            if (saveStatus) {
                saveStatus.textContent = 'Sauvegarde en cours...';
                saveStatus.classList.remove('saved', 'error');
                saveStatus.classList.add('saving');
            }

            // Auto-save after 2 seconds of inactivity
            autoSaveTimer = setTimeout(() => {
                saveNotes(textarea, true);
            }, 2000);
        });

        // Save on Ctrl+S
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                saveNotes(textarea);
            }
        });
    }
}

function saveNotes(textarea, isAutoSave = false) {
    if (!textarea) return;

    try {
        const content = textarea.value;
        const timestamp = Date.now();

        // Save to localStorage
        localStorage.setItem(NOTES_STORAGE_KEY, content);
        localStorage.setItem(NOTES_TIMESTAMP_KEY, timestamp.toString());

        // Update status
        const saveStatus = document.getElementById('saveStatus');
        if (saveStatus) {
            saveStatus.textContent = 'Sauvegardé';
            saveStatus.classList.remove('saving', 'error');
            saveStatus.classList.add('saved');

            // Reset status after 2 seconds
            setTimeout(() => {
                if (!autoSaveTimer) {
                    saveStatus.textContent = 'Prêt';
                    saveStatus.classList.remove('saved');
                }
            }, 2000);
        }

        // Update last saved timestamp
        const lastSaved = document.getElementById('lastSaved');
        if (lastSaved) {
            lastSaved.textContent = formatDateTime(new Date(timestamp));
        }

        if (!isAutoSave) {
            showToast('Notes sauvegardées avec succès', 'success');
        }
    } catch (error) {
        console.error('Error saving notes:', error);

        const saveStatus = document.getElementById('saveStatus');
        if (saveStatus) {
            saveStatus.textContent = 'Erreur de sauvegarde';
            saveStatus.classList.remove('saving', 'saved');
            saveStatus.classList.add('error');
        }

        if (!isAutoSave) {
            showToast('Erreur lors de la sauvegarde', 'error');
        }
    }
}

function clearNotes() {
    try {
        localStorage.removeItem(NOTES_STORAGE_KEY);
        localStorage.removeItem(NOTES_TIMESTAMP_KEY);

        const lastSaved = document.getElementById('lastSaved');
        if (lastSaved) {
            lastSaved.textContent = 'Jamais';
        }

        const saveStatus = document.getElementById('saveStatus');
        if (saveStatus) {
            saveStatus.textContent = 'Prêt';
            saveStatus.classList.remove('saved', 'error');
        }
    } catch (error) {
        console.error('Error clearing notes:', error);
    }
}

function updateNotesStats() {
    const textarea = document.getElementById('notesTextarea');
    if (!textarea) return;

    const content = textarea.value;
    const charCount = content.length;
    const lineCount = content === '' ? 0 : content.split('\n').length;

    const charCountEl = document.getElementById('charCount');
    const lineCountEl = document.getElementById('lineCount');

    if (charCountEl) {
        charCountEl.textContent = charCount.toLocaleString('fr-FR');
    }

    if (lineCountEl) {
        lineCountEl.textContent = lineCount.toLocaleString('fr-FR');
    }
}

function formatDateTime(date) {
    const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    return new Intl.DateTimeFormat('fr-FR', options).format(date);
}

// Export functions for external use
export function getNotesContent() {
    return localStorage.getItem(NOTES_STORAGE_KEY) || '';
}

export function setNotesContent(content) {
    try {
        localStorage.setItem(NOTES_STORAGE_KEY, content);
        localStorage.setItem(NOTES_TIMESTAMP_KEY, Date.now().toString());
        showToast('Notes mises à jour', 'success');
        return true;
    } catch (error) {
        console.error('Error setting notes:', error);
        showToast('Erreur lors de la mise à jour', 'error');
        return false;
    }
}

export function clearNotesData() {
    try {
        localStorage.removeItem(NOTES_STORAGE_KEY);
        localStorage.removeItem(NOTES_TIMESTAMP_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing notes:', error);
        return false;
    }
}
