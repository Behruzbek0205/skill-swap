// Simple Skill Swap Website JavaScript

// Simple data storage
let currentUser = null;
let users = [];

// Sample users data
const sampleUsers = [
    {
        id: 1,
        name: "Alex Johnson",
        location: "New York, NY",
        about: "Full-stack developer with 5+ years of experience.",
        skills: ["JavaScript", "React", "Node.js", "Python"],
        avatar: "https://via.placeholder.com/100/6366f1/ffffff?text=A"
    },
    {
        id: 2,
        name: "Sarah Chen",
        location: "San Francisco, CA",
        about: "AI/ML engineer specializing in computer vision.",
        skills: ["Python", "TensorFlow", "PyTorch", "JavaScript"],
        avatar: "https://via.placeholder.com/100/8b5cf6/ffffff?text=S"
    },
    {
        id: 3,
        name: "Mike Rodriguez",
        location: "Austin, TX",
        about: "SAT tutor with 8 years of experience.",
        skills: ["SAT Math", "SAT Reading", "Mathematics"],
        avatar: "https://via.placeholder.com/100/06b6d4/ffffff?text=M"
    }
];

// Start the app when page loads
document.addEventListener('DOMContentLoaded', function() {
    setupSimpleApp();
    loadUsers();
});

// Simple app setup
function setupSimpleApp() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('skillSwapUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateLoginButton();
    }
    
    // Hide welcome animation after 3 seconds
    setTimeout(() => {
        const welcomeAnimation = document.getElementById('welcomeAnimation');
        if (welcomeAnimation) {
            welcomeAnimation.style.display = 'none';
        }
    }, 3000);
    
    // Setup simple buttons
    setupButtons();
}

// Setup all buttons
function setupButtons() {
    // Sign up button
    const signupBtn = document.getElementById('signupBtn');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => openModal('authModal'));
    }
    
    // View button
    const viewBtn = document.getElementById('viewBtn');
    if (viewBtn) {
        viewBtn.addEventListener('click', () => {
            document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Login button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openModal('authModal'));
    }
    
    // Close buttons
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Auth tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            switchAuthTab(targetTab);
        });
    });
    
    // Forms
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Filter button
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) {
        filterBtn.addEventListener('click', applyFilters);
    }
    
    // Profile buttons
    const goBackBtn = document.getElementById('goBackBtn');
    const sendRequestBtn = document.getElementById('sendRequestBtn');
    
    if (goBackBtn) {
        goBackBtn.addEventListener('click', () => closeModal('profileModal'));
    }
    
    if (sendRequestBtn) {
        sendRequestBtn.addEventListener('click', () => openModal('confirmModal'));
    }
    
    // Confirmation buttons
    const confirmYes = document.getElementById('confirmYes');
    const confirmNo = document.getElementById('confirmNo');
    
    if (confirmYes) {
        confirmYes.addEventListener('click', handleSendRequest);
    }
    
    if (confirmNo) {
        confirmNo.addEventListener('click', () => closeModal('confirmModal'));
    }
}

// Load users
function loadUsers() {
    users = [...sampleUsers];
    showUsers(users);
}

// Show users list
function showUsers(usersToShow) {
    const usersList = document.getElementById('usersList');
    if (!usersList) return;
    
    usersList.innerHTML = '';
    
    usersToShow.forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        
        const skillsHtml = user.skills.map(skill => 
            `<span class="skill-tag">${skill}</span>`
        ).join('');
        
        userItem.innerHTML = `
            <div class="user-info">
                <h3>${user.name}</h3>
                <p>${user.location}</p>
                <div class="user-skills">
                    ${skillsHtml}
                </div>
            </div>
            <div class="user-actions">
                <button class="btn btn-primary" onclick="viewUserProfile(${user.id})">View</button>
                <button class="btn btn-secondary" onclick="removeUser(${user.id})">Remove</button>
            </div>
        `;
        
        usersList.appendChild(userItem);
    });
}

// View user profile
function viewUserProfile(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // Fill profile modal
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileLocation').textContent = user.location;
    document.getElementById('profileAbout').textContent = user.about;
    document.getElementById('profileAvatar').src = user.avatar;
    
    // Fill skills
    const profileSkills = document.getElementById('profileSkills');
    if (profileSkills) {
        profileSkills.innerHTML = user.skills.map(skill => 
            `<span class="skill-tag">${skill}</span>`
        ).join('');
    }
    
    openModal('profileModal');
}

// Remove user
function removeUser(userId) {
    users = users.filter(u => u.id !== userId);
    showUsers(users);
    showMessage('User removed', 'info');
}

// Apply filters
function applyFilters() {
    const skillFilter = document.getElementById('skillSelect').value;
    const levelFilter = document.getElementById('levelSelect').value;
    
    let filteredUsers = [...sampleUsers];
    
    if (skillFilter) {
        filteredUsers = filteredUsers.filter(user => 
            user.skills.some(skill => skill.toLowerCase().includes(skillFilter.toLowerCase()))
        );
    }
    
    if (levelFilter) {
        // Simple level filtering
        filteredUsers = filteredUsers.filter(user => 
            user.skills.length >= getLevelNumber(levelFilter)
        );
    }
    
    showUsers(filteredUsers);
}

// Get level number for filtering
function getLevelNumber(level) {
    switch(level) {
        case 'good': return 1;
        case 'medium': return 2;
        case 'hard': return 3;
        case 'expert': return 4;
        default: return 0;
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    
    const userData = {
        id: Date.now(),
        name: document.getElementById('signupName').value,
        email: document.getElementById('signupEmail').value,
        phone: document.getElementById('signupPhone').value,
        password: document.getElementById('signupPassword').value
    };
    
    currentUser = userData;
    localStorage.setItem('skillSwapUser', JSON.stringify(userData));
    
    closeModal('authModal');
    updateLoginButton();
    
    showMessage('Account created!', 'success');
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (email && password) {
        currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email
        };
        
        localStorage.setItem('skillSwapUser', JSON.stringify(currentUser));
        closeModal('authModal');
        updateLoginButton();
        
        showMessage('Logged in!', 'success');
    } else {
        showMessage('Please fill all fields', 'error');
    }
}

// Update login button
function updateLoginButton() {
    if (currentUser) {
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.addEventListener('click', () => openModal('dashboardModal'));
        }
    }
}

// Handle send request
function handleSendRequest() {
    if (!currentUser) {
        showMessage('Please log in first', 'error');
        return;
    }
    
    closeModal('confirmModal');
    closeModal('profileModal');
    
    showMessage('Request sent!', 'success');
}

// Simple modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Switch auth tabs
function switchAuthTab(targetTab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === targetTab) {
            tab.classList.add('active');
        }
    });
    
    forms.forEach(form => {
        form.classList.remove('active');
        if (form.id === targetTab + 'Form') {
            form.classList.add('active');
        }
    });
}

// Simple message display
function showMessage(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `simple-notification ${type}`;
    notification.innerHTML = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        z-index: 4000;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

