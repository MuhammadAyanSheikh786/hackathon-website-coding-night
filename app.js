// DOM Elements
const authSection = document.getElementById('auth-section');
const appSection = document.getElementById('app-section');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const tabButtons = document.querySelectorAll('.tab-btn');
const postForm = document.getElementById('post-form');
const postsContainer = document.getElementById('posts-container');
const noPosts = document.getElementById('no-posts');
const searchInput = document.getElementById('search-input');
const userAvatar = document.getElementById('user-avatar');
const userAvatarImg = document.getElementById('user-avatar-img');
const storiesContainer = document.querySelector('.stories-container');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const editModal = document.getElementById('edit-modal');
const editPostForm = document.getElementById('edit-post-form');
const closeEditModal = document.getElementById('close-edit-modal');
const cancelEdit = document.getElementById('cancel-edit');
const createModal = document.getElementById('create-modal');
const createBtn = document.getElementById('create-btn');
const closeCreateModal = document.getElementById('close-create-modal');
const userMenuBtn = document.getElementById('user-menu-btn');
const userDropdown = document.getElementById('user-dropdown');
const logoutBtn = document.getElementById('logout-btn');
const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');
const mediaUpload = document.getElementById('media-upload');
const uploadPlaceholder = document.getElementById('upload-placeholder');
const mediaPreview = document.getElementById('media-preview');
const previewMedia = document.getElementById('preview-media');
const previewVideo = document.getElementById('preview-video');
const removeMediaBtn = document.getElementById('remove-media');
const uploadOptionBtns = document.querySelectorAll('.upload-option-btn');
const messagesBtn = document.getElementById('messages-btn');
const messagesModal = document.getElementById('messages-modal');
const closeMessagesModal = document.getElementById('close-messages-modal');
const friendsContainer = document.getElementById('friends-container');
const chatContainer = document.getElementById('chat-container');
const noChatSelected = document.getElementById('no-chat-selected');
const messagesList = document.getElementById('messages-list');
const messageInput = document.getElementById('message-input');
const sendMessageBtn = document.getElementById('send-message');
const messageNotification = document.getElementById('message-notification');
const addStoryBtn = document.getElementById('add-story-btn');
const storyModal = document.getElementById('story-modal');
const closeStoryModal = document.getElementById('close-story-modal');
const storyForm = document.getElementById('story-form');
const storyContent = document.getElementById('story-content');
const storyCharCount = document.querySelector('.char-count');
const storyMediaUpload = document.getElementById('story-media-upload');
const storyUploadPlaceholder = document.getElementById('story-upload-placeholder');
const storyMediaPreview = document.getElementById('story-media-preview');
const storyPreviewMedia = document.getElementById('story-preview-media');
const storyPreviewVideo = document.getElementById('story-preview-video');
const removeStoryMedia = document.getElementById('remove-story-media');
const storyViewModal = document.getElementById('story-view-modal');
const closeStoryView = document.getElementById('close-story-view');
const storyViewAvatar = document.getElementById('story-view-avatar');
const storyViewAvatarImg = document.getElementById('story-view-avatar-img');
const storyViewUsername = document.getElementById('story-view-username');
const storyViewTime = document.getElementById('story-view-time');
const storyViewImage = document.getElementById('story-view-image');
const storyViewVideo = document.getElementById('story-view-video');
const storyViewText = document.getElementById('story-view-text');
const storyReplyInput = document.getElementById('story-reply-input');
const sendStoryReply = document.getElementById('send-story-reply');
const createStoryBtn = document.getElementById('create-story-btn');
const groupsBtn = document.getElementById('groups-btn');
const groupsModal = document.getElementById('groups-modal');
const closeGroupsModal = document.getElementById('close-groups-modal');
const groupsGrid = document.getElementById('groups-grid');
const groupChatContainer = document.getElementById('group-chat-container');
const groupMessagesList = document.getElementById('group-messages-list');
const groupMessageInput = document.getElementById('group-message-input');
const sendGroupMessage = document.getElementById('send-group-message');
const createGroupModal = document.getElementById('create-group-modal');
const closeCreateGroupModal = document.getElementById('close-create-group-modal');
const createGroupForm = document.getElementById('create-group-form');
const createGroupModalBtn = document.getElementById('create-group-modal-btn');
const cancelCreateGroup = document.getElementById('cancel-create-group');
const friendsSelection = document.getElementById('friends-selection');
const groupNotification = document.getElementById('group-notification');
const notificationsBtn = document.getElementById('notifications-btn');
const notificationsModal = document.getElementById('notifications-modal');
const closeNotificationsModal = document.getElementById('close-notifications-modal');
const notificationsList = document.getElementById('notifications-list');
const notificationBadge = document.getElementById('notification-badge');
const profileModal = document.getElementById('profile-modal');
const closeProfileModal = document.getElementById('close-profile-modal');
const profileBtn = document.getElementById('profile-btn');
const profileName = document.getElementById('profile-name');
const profileUsername = document.getElementById('profile-username');
const profileBio = document.getElementById('profile-bio');
const editBioBtn = document.getElementById('edit-bio-btn');
const bioEdit = document.getElementById('bio-edit');
const bioInput = document.getElementById('bio-input');
const cancelBio = document.getElementById('cancel-bio');
const saveBio = document.getElementById('save-bio');
const profilePosts = document.getElementById('profile-posts');
const postsCount = document.getElementById('posts-count');
const friendsCount = document.getElementById('friends-count');
const groupsCount = document.getElementById('groups-count');
const profileAvatarImg = document.getElementById('profile-avatar-img');
const changeAvatarBtn = document.getElementById('change-avatar-btn');
const avatarUpload = document.getElementById('avatar-upload');
const createGroupBtn = document.getElementById('create-group-btn');

// App State
let currentUser = null;
let posts = [];
let users = [];
let stories = [];
let friends = [];
let messages = {};
let groups = [];
let notifications = [];
let currentEditPostId = null;
let selectedMediaFile = null;
let selectedMediaType = 'image';
let currentChatFriend = null;
let currentGroup = null;
let autoCommentTimeouts = [];

// Predefined friends with bios
const predefinedFriends = [
    {
        id: 'friend1',
        name: 'Ali Khan',
        username: 'alikhan',
        email: 'ali@example.com',
        avatar: 'A',
        bio: 'Software Developer | Travel Enthusiast | Coffee Lover ☕',
        online: true,
        hasProfilePic: false
    },
    {
        id: 'friend2', 
        name: 'Sara Ahmed',
        username: 'saraahmed',
        email: 'sara@example.com',
        avatar: 'S',
        bio: 'Digital Marketer | Foodie 🍕 | Bookworm 📚',
        online: true,
        hasProfilePic: false
    },
    {
        id: 'friend3',
        name: 'Usman Malik',
        username: 'usmanmalik',
        email: 'usman@example.com',
        avatar: 'U',
        bio: 'Photographer 📸 | Adventure Seeker | Music Producer 🎵',
        online: false,
        hasProfilePic: false
    },
    {
        id: 'friend4',
        name: 'Fatima Noor',
        username: 'fatimanoor',
        email: 'fatima@example.com',
        avatar: 'F',
        bio: 'Graphic Designer 🎨 | Yoga Instructor | Nature Lover 🌿',
        online: true,
        hasProfilePic: false
    }
];

// Auto comments data
const autoComments = [
    "Wow, this is amazing! 😍",
    "Great post! 👍",
    "I totally agree with this!",
    "This made my day! 😊",
    "Awesome content! 🔥",
    "Thanks for sharing!",
    "So true! 🙌",
    "Beautiful! 💫",
    "This is fantastic!",
    "Love this! ❤️",
    "You're amazing!",
    "Keep it up! 💪",
    "This is so helpful!",
    "Brilliant! ✨",
    "Can't wait for more!",
    "This is exactly what I needed!",
    "You're inspiring!",
    "So well said!",
    "This deserves more attention!",
    "Perfect! 👌"
];

// Initialize the app
function initApp() {
    console.log("Initializing ChillZone...");
    
    // Load users from localStorage
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        users = [];
    }
    
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        
        // Initialize user profile if not exists
        if (!currentUser.bio) {
            currentUser.bio = "Welcome to my profile! 👋";
        }
        if (!currentUser.profilePic) {
            currentUser.profilePic = "";
        }
        
        showAppSection();
    }
    
    // Load posts from localStorage
    const savedPosts = localStorage.getItem('posts');
    if (savedPosts) {
        posts = JSON.parse(savedPosts);
    } else {
        posts = [];
    }
    
    // Load stories from localStorage
    const savedStories = localStorage.getItem('stories');
    if (savedStories) {
        stories = JSON.parse(savedStories);
        
        // Clean up expired stories (older than 20 minutes)
        const now = new Date();
        stories = stories.filter(story => {
            const storyTime = new Date(story.timestamp);
            const diffMinutes = (now - storyTime) / (1000 * 60);
            return diffMinutes < 20;
        });
        localStorage.setItem('stories', JSON.stringify(stories));
    } else {
        stories = [];
    }
    
    // Load messages from localStorage
    const savedMessages = localStorage.getItem('messages');
    if (savedMessages) {
        messages = JSON.parse(savedMessages);
    } else {
        messages = {};
    }
    
    // Load groups from localStorage
    const savedGroups = localStorage.getItem('groups');
    if (savedGroups) {
        groups = JSON.parse(savedGroups);
    } else {
        groups = [];
    }
    
    // Load notifications from localStorage
    const savedNotifications = localStorage.getItem('notifications');
    if (savedNotifications) {
        notifications = JSON.parse(savedNotifications);
    } else {
        notifications = [];
    }
    
    // Initialize friends
    friends = [...predefinedFriends];
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    setupEventListeners();
    renderPosts();
    updateUnreadCount();
    updateNotificationBadge();
    
    if (currentUser) {
        generateStories();
        renderFriendsList();
        renderGroups();
        renderNotifications();
        updateProfileStats();
    }
}

// Set up event listeners
function setupEventListeners() {
    // Auth tab switching
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = button.getAttribute('data-tab');
            switchAuthTab(tab);
        });
    });
    
    // Switch between login/signup
    switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        switchAuthTab('signup');
    });
    
    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        switchAuthTab('login');
    });
    
    // Login form
    loginForm.addEventListener('submit', handleLogin);
    
    // Signup form
    signupForm.addEventListener('submit', handleSignup);
    
    // Post creation
    postForm.addEventListener('submit', handlePostCreation);
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Edit modal
    closeEditModal.addEventListener('click', closeEditModalFunc);
    cancelEdit.addEventListener('click', closeEditModalFunc);
    editPostForm.addEventListener('submit', handleEditPost);
    
    // Create modal
    createBtn.addEventListener('click', openCreateModal);
    closeCreateModal.addEventListener('click', closeCreateModalFunc);
    
    // User menu
    userMenuBtn.addEventListener('click', toggleUserDropdown);
    
    // Logout
    logoutBtn.addEventListener('click', handleLogout);
    
    // Media upload functionality
    uploadOptionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            selectedMediaType = e.currentTarget.getAttribute('data-type');
            mediaUpload.accept = selectedMediaType === 'image' ? 'image/*' : 'video/*';
            mediaUpload.click();
        });
    });
    
    uploadPlaceholder.addEventListener('click', () => {
        mediaUpload.click();
    });
    
    mediaUpload.addEventListener('change', handleMediaUpload);
    removeMediaBtn.addEventListener('click', removeMedia);
    
    // Messages functionality
    messagesBtn.addEventListener('click', openMessagesModal);
    closeMessagesModal.addEventListener('click', closeMessagesModalFunc);
    sendMessageBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Story functionality
    addStoryBtn.addEventListener('click', openStoryModal);
    closeStoryModal.addEventListener('click', closeStoryModalFunc);
    storyForm.addEventListener('submit', handleStoryCreation);
    storyContent.addEventListener('input', updateStoryCharCount);
    createStoryBtn.addEventListener('click', openStoryModal);
    
    storyUploadPlaceholder.addEventListener('click', () => {
        storyMediaUpload.click();
    });
    
    storyMediaUpload.addEventListener('change', handleStoryMediaUpload);
    removeStoryMedia.addEventListener('click', removeStoryMediaFunc);
    
    closeStoryView.addEventListener('click', closeStoryViewFunc);
    sendStoryReply.addEventListener('click', sendStoryReplyFunc);
    storyReplyInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendStoryReplyFunc();
        }
    });
    
    // Groups functionality
    groupsBtn.addEventListener('click', openGroupsModal);
    closeGroupsModal.addEventListener('click', closeGroupsModalFunc);
    sendGroupMessage.addEventListener('click', sendGroupMessageFunc);
    groupMessageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendGroupMessageFunc();
        }
    });
    
    createGroupModalBtn.addEventListener('click', openCreateGroupModal);
    closeCreateGroupModal.addEventListener('click', closeCreateGroupModalFunc);
    createGroupForm.addEventListener('submit', handleCreateGroup);
    cancelCreateGroup.addEventListener('click', closeCreateGroupModalFunc);
    
    // Notifications functionality
    notificationsBtn.addEventListener('click', openNotificationsModal);
    closeNotificationsModal.addEventListener('click', closeNotificationsModalFunc);
    
    // Profile functionality
    profileBtn.addEventListener('click', openProfileModal);
    closeProfileModal.addEventListener('click', closeProfileModalFunc);
    editBioBtn.addEventListener('click', startBioEdit);
    cancelBio.addEventListener('click', cancelBioEdit);
    saveBio.addEventListener('click', saveBioEdit);
    bioInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            saveBioEdit();
        }
    });
    
    // Avatar upload
    changeAvatarBtn.addEventListener('click', () => avatarUpload.click());
    avatarUpload.addEventListener('change', handleAvatarUpload);
    
    createGroupBtn.addEventListener('click', openCreateGroupModal);
    
    // Drag and drop for media
    setupDragAndDrop(uploadPlaceholder, mediaUpload);
    setupDragAndDrop(storyUploadPlaceholder, storyMediaUpload);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModalFunc();
        }
        if (e.target === createModal) {
            closeCreateModalFunc();
        }
        if (e.target === messagesModal) {
            closeMessagesModalFunc();
        }
        if (e.target === storyModal) {
            closeStoryModalFunc();
        }
        if (e.target === storyViewModal) {
            closeStoryViewFunc();
        }
        if (e.target === groupsModal) {
            closeGroupsModalFunc();
        }
        if (e.target === createGroupModal) {
            closeCreateGroupModalFunc();
        }
        if (e.target === notificationsModal) {
            closeNotificationsModalFunc();
        }
        if (e.target === profileModal) {
            closeProfileModalFunc();
        }
        if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.add('hidden');
        }
    });
}

// Setup drag and drop
function setupDragAndDrop(dropZone, fileInput) {
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--primary)';
        dropZone.style.backgroundColor = 'var(--light-gray)';
    });
    
    dropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border)';
        dropZone.style.backgroundColor = 'transparent';
    });
    
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border)';
        dropZone.style.backgroundColor = 'transparent';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            if (fileInput === mediaUpload) {
                handleMediaFile(files[0]);
            } else {
                handleStoryMediaFile(files[0]);
            }
        }
    });
}

// Auth tab switching
function switchAuthTab(tab) {
    // Update active tab button
    tabButtons.forEach(button => {
        if (button.getAttribute('data-tab') === tab) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    
    // Show active form
    document.querySelectorAll('.auth-form').forEach(form => {
        if (form.id === `${tab}-form`) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
    });
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // Find user in users array
    const user = users.find(u => 
        (u.username === username || u.email === username) && 
        u.password === password
    );
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showAppSection();
    } else {
        alert('Invalid username/email or password');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === email || u.username === username);
    if (existingUser) {
        alert('User with this email or username already exists');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        username: username,
        email: email,
        password: password,
        avatar: name.charAt(0).toUpperCase(),
        bio: "Welcome to my profile! 👋",
        profilePic: ""
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showAppSection();
}

// Show app section after login
function showAppSection() {
    authSection.classList.add('hidden');
    appSection.classList.remove('hidden');
    
    // Update user avatar
    userAvatar.textContent = currentUser.avatar;
    
    // Load profile picture if exists
    if (currentUser.profilePic) {
        userAvatarImg.src = currentUser.profilePic;
        userAvatarImg.classList.remove('hidden');
        userAvatar.classList.add('hidden');
    }
    
    // Render posts and stories
    renderPosts();
    generateStories();
    renderFriendsList();
    renderGroups();
    renderNotifications();
    updateUnreadCount();
    updateNotificationBadge();
    updateProfileStats();
}

// Generate stories
function generateStories() {
    if (users.length === 0) return;
    
    storiesContainer.innerHTML = `
        <div class="story add-story" id="add-story-btn">
            <div class="story-avatar">
                <i class="fas fa-plus"></i>
            </div>
            <span>Your Story</span>
        </div>
    `;
    
    // Filter stories that are less than 20 minutes old
    const now = new Date();
    const recentStories = stories.filter(story => {
        const storyTime = new Date(story.timestamp);
        const diffMinutes = (now - storyTime) / (1000 * 60);
        return diffMinutes < 20;
    });
    
    // Group stories by user
    const storiesByUser = {};
    recentStories.forEach(story => {
        if (!storiesByUser[story.userId]) {
            storiesByUser[story.userId] = [];
        }
        storiesByUser[story.userId].push(story);
    });
    
    // Add stories to container
    Object.keys(storiesByUser).forEach(userId => {
        const userStories = storiesByUser[userId];
        const user = users.find(u => u.id === userId) || predefinedFriends.find(f => f.id === userId);
        
        if (user && user.id !== currentUser.id) {
            const storyElement = document.createElement('div');
            storyElement.className = 'story has-story';
            storyElement.innerHTML = `
                <div class="story-avatar">${user.avatar}</div>
                <span>${user.username}</span>
            `;
            
            storyElement.addEventListener('click', () => {
                viewStory(userId, userStories);
            });
            
            storiesContainer.appendChild(storyElement);
        }
    });
}

// View story
function viewStory(userId, userStories) {
    const user = users.find(u => u.id === userId) || predefinedFriends.find(f => f.id === userId);
    const story = userStories[0];
    
    if (story) {
        storyViewAvatar.textContent = user.avatar;
        storyViewUsername.textContent = user.username;
        
        // Calculate expiry time
        const storyTime = new Date(story.timestamp);
        const expiryTime = new Date(storyTime.getTime() + 20 * 60 * 1000);
        const timeLeft = Math.max(0, (expiryTime - new Date()) / 1000 / 60);
        
        storyViewTime.textContent = `${Math.floor(timeLeft)}m left`;
        storyViewText.textContent = story.content || '';
        
        if (story.mediaUrl) {
            if (story.mediaType === 'image') {
                storyViewImage.src = story.mediaUrl;
                storyViewImage.classList.remove('hidden');
                storyViewVideo.classList.add('hidden');
            } else if (story.mediaType === 'video') {
                storyViewVideo.src = story.mediaUrl;
                storyViewVideo.classList.remove('hidden');
                storyViewImage.classList.add('hidden');
            }
        } else {
            storyViewImage.classList.add('hidden');
            storyViewVideo.classList.add('hidden');
        }
        
        storyViewModal.classList.remove('hidden');
    }
}

// Close story view
function closeStoryViewFunc() {
    storyViewModal.classList.add('hidden');
    storyViewImage.classList.add('hidden');
    storyViewVideo.classList.add('hidden');
    storyReplyInput.value = '';
}

// Send story reply
function sendStoryReplyFunc() {
    const replyText = storyReplyInput.value.trim();
    if (replyText) {
        alert(`Reply sent: "${replyText}"`);
        storyReplyInput.value = '';
    }
}

// Handle media upload
function handleMediaUpload(e) {
    const file = e.target.files[0];
    if (file) {
        handleMediaFile(file);
    }
}

function handleMediaFile(file) {
    if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        selectedMediaFile = file;
        selectedMediaType = file.type.startsWith('image/') ? 'image' : 'video';
        const reader = new FileReader();
        
        reader.onload = function(e) {
            if (selectedMediaType === 'image') {
                previewMedia.src = e.target.result;
                previewMedia.classList.remove('hidden');
                previewVideo.classList.add('hidden');
            } else {
                previewVideo.src = e.target.result;
                previewVideo.classList.remove('hidden');
                previewMedia.classList.add('hidden');
            }
            uploadPlaceholder.classList.add('hidden');
            mediaPreview.classList.remove('hidden');
        };
        
        reader.readAsDataURL(file);
    } else {
        alert('Please select a valid image or video file');
    }
}

function removeMedia() {
    selectedMediaFile = null;
    mediaUpload.value = '';
    uploadPlaceholder.classList.remove('hidden');
    mediaPreview.classList.add('hidden');
}

// Handle story media upload
function handleStoryMediaUpload(e) {
    const file = e.target.files[0];
    if (file) {
        handleStoryMediaFile(file);
    }
}

function handleStoryMediaFile(file) {
    if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            if (file.type.startsWith('image/')) {
                storyPreviewMedia.src = e.target.result;
                storyPreviewMedia.classList.remove('hidden');
                storyPreviewVideo.classList.add('hidden');
            } else {
                storyPreviewVideo.src = e.target.result;
                storyPreviewVideo.classList.remove('hidden');
                storyPreviewMedia.classList.add('hidden');
            }
            storyUploadPlaceholder.classList.add('hidden');
            storyMediaPreview.classList.remove('hidden');
        };
        
        reader.readAsDataURL(file);
    } else {
        alert('Please select a valid image or video file');
    }
}

function removeStoryMediaFunc() {
    storyMediaUpload.value = '';
    storyUploadPlaceholder.classList.remove('hidden');
    storyMediaPreview.classList.add('hidden');
}

// Open create modal
function openCreateModal() {
    createModal.classList.remove('hidden');
    removeMedia();
}

// Close create modal
function closeCreateModalFunc() {
    createModal.classList.add('hidden');
    postForm.reset();
    removeMedia();
}

// Open story modal
function openStoryModal() {
    storyModal.classList.remove('hidden');
    removeStoryMediaFunc();
    storyContent.value = '';
    updateStoryCharCount();
}

// Close story modal
function closeStoryModalFunc() {
    storyModal.classList.add('hidden');
    storyForm.reset();
    removeStoryMediaFunc();
}

// Update story character count
function updateStoryCharCount() {
    const count = storyContent.value.length;
    storyCharCount.textContent = `${count}/100`;
}

// Handle story creation
function handleStoryCreation(e) {
    e.preventDefault();
    
    const content = storyContent.value;
    let mediaUrl = '';
    let mediaType = '';
    
    if (storyMediaUpload.files[0]) {
        const file = storyMediaUpload.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            mediaUrl = e.target.result;
            mediaType = file.type.startsWith('image/') ? 'image' : 'video';
            createStoryWithMedia(content, mediaUrl, mediaType);
        };
        
        reader.readAsDataURL(file);
    } else {
        createStoryWithMedia(content, mediaUrl, mediaType);
    }
}

function createStoryWithMedia(content, mediaUrl, mediaType) {
    // Create new story
    const newStory = {
        id: Date.now().toString(),
        userId: currentUser.id,
        content: content,
        mediaUrl: mediaUrl,
        mediaType: mediaType,
        timestamp: new Date().toISOString()
    };
    
    // Add to stories array
    stories.push(newStory);
    
    // Save to localStorage
    localStorage.setItem('stories', JSON.stringify(stories));
    
    // Regenerate stories
    generateStories();
    
    // Close modal and reset form
    closeStoryModalFunc();
}

// Handle post creation
function handlePostCreation(e) {
    e.preventDefault();
    
    const content = document.getElementById('post-content').value;
    
    if (!content.trim()) {
        alert('Please enter some content for your post');
        return;
    }
    
    let mediaUrl = '';
    let mediaType = '';
    
    // If media is selected, convert to data URL
    if (selectedMediaFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            mediaUrl = e.target.result;
            mediaType = selectedMediaType;
            createPostWithMedia(content, mediaUrl, mediaType);
        };
        reader.readAsDataURL(selectedMediaFile);
    } else {
        createPostWithMedia(content, mediaUrl, mediaType);
    }
}

function createPostWithMedia(content, mediaUrl, mediaType) {
    // Create new post
    const newPost = {
        id: Date.now().toString(),
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        content: content,
        mediaUrl: mediaUrl,
        mediaType: mediaType,
        timestamp: new Date().toISOString(),
        reactions: {
            like: 0,
            love: 0,
            laugh: 0,
            wow: 0,
            sad: 0,
            angry: 0
        },
        comments: []
    };
    
    // Add to posts array
    posts.unshift(newPost);
    
    // Save to localStorage
    savePosts();
    
    // Render posts
    renderPosts();
    
    // Close modal and reset form
    closeCreateModalFunc();
}

// Render posts to the DOM
function renderPosts() {
    // Get search term
    const searchTerm = searchInput.value.toLowerCase();
    
    // Filter posts based on search
    let filteredPosts = posts;
    if (searchTerm) {
        filteredPosts = posts.filter(post => 
            post.content.toLowerCase().includes(searchTerm) ||
            post.userName.toLowerCase().includes(searchTerm)
        );
    }
    
    // Clear posts container
    postsContainer.innerHTML = '';
    
    // Show no posts message if applicable
    if (filteredPosts.length === 0) {
        noPosts.classList.remove('hidden');
        return;
    } else {
        noPosts.classList.add('hidden');
    }
    
    // Create post elements
    filteredPosts.forEach(post => {
        const postElement = createPostElement(post);
        postsContainer.appendChild(postElement);
    });
}

// Create a post element
function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.setAttribute('data-post-id', post.id);
    
    // Format timestamp
    const postDate = new Date(post.timestamp);
    const timeString = formatTimeAgo(postDate);
    
    // Calculate total reactions
    const totalReactions = Object.values(post.reactions).reduce((sum, count) => sum + count, 0);
    
    // Count comments
    const commentCount = post.comments ? post.comments.length : 0;
    
    postDiv.innerHTML = `
        <div class="post-header">
            <div class="post-user">
                <div class="user-avatar">${post.userAvatar}</div>
                <div class="user-details">
                    <h4>${post.userName}</h4>
                    <div class="post-time">${timeString}</div>
                </div>
            </div>
            <div class="post-actions">
                ${post.userId === currentUser.id ? `
                    <button class="post-action-btn edit-post" title="Edit Post">
                        <i class="fas fa-ellipsis-h"></i>
                    </button>
                ` : ''}
            </div>
        </div>
        ${post.mediaUrl ? `
            ${post.mediaType === 'image' ? 
                `<img src="${post.mediaUrl}" alt="Post image" class="post-media">` : 
                `<video src="${post.mediaUrl}" controls class="post-media"></video>`
            }
        ` : ''}
        <div class="post-content">${post.content}</div>
        <div class="post-stats">
            <div class="like-count">
                <i class="fas fa-heart"></i>
                <span>${totalReactions}</span>
            </div>
            <div class="comment-count">
                <i class="fas fa-comment"></i>
                <span>${commentCount}</span>
            </div>
        </div>
        <div class="post-interactions">
            <button class="interaction-btn ${post.reactions.like > 0 ? 'liked' : ''}" data-reaction="like">
                <i class="fas fa-heart"></i>
                <span>Like</span>
            </button>
            <button class="interaction-btn" data-reaction="love">
                <i class="fas fa-heart"></i>
                <span>Love</span>
            </button>
            <button class="interaction-btn" data-reaction="laugh">
                <i class="fas fa-laugh"></i>
                <span>Haha</span>
            </button>
            <button class="interaction-btn" data-reaction="wow">
                <i class="fas fa-surprise"></i>
                <span>Wow</span>
            </button>
            <button class="interaction-btn comment-btn-toggle">
                <i class="fas fa-comment"></i>
                <span>Comment</span>
            </button>
        </div>
        <div class="comments-section hidden">
            ${post.comments && post.comments.length > 0 ? post.comments.map(comment => `
                <div class="comment ${comment.isAuto ? 'auto-comment' : ''}">
                    <div class="comment-avatar">${comment.userAvatar}</div>
                    <div class="comment-content">
                        <div class="comment-header">
                            <span class="comment-username">${comment.userName}</span>
                            <span class="comment-time">${formatTimeAgo(new Date(comment.timestamp))}</span>
                        </div>
                        <div class="comment-text">${comment.text}</div>
                    </div>
                </div>
            `).join('') : ''}
            <div class="comment-input">
                <input type="text" placeholder="Write a comment...">
                <button class="comment-btn">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners to buttons
    const editBtn = postDiv.querySelector('.edit-post');
    const reactionBtns = postDiv.querySelectorAll('.interaction-btn[data-reaction]');
    const commentToggleBtn = postDiv.querySelector('.comment-btn-toggle');
    const commentSection = postDiv.querySelector('.comments-section');
    const commentInput = postDiv.querySelector('.comment-input input');
    const commentBtn = postDiv.querySelector('.comment-btn');
    
    if (editBtn) {
        editBtn.addEventListener('click', () => openEditModal(post.id));
    }
    
    reactionBtns.forEach(btn => {
        btn.addEventListener('click', () => handleReaction(post.id, btn.getAttribute('data-reaction')));
    });
    
    commentToggleBtn.addEventListener('click', () => {
        commentSection.classList.toggle('hidden');
    });
    
    commentBtn.addEventListener('click', () => {
        addComment(post.id, commentInput.value);
        commentInput.value = '';
    });
    
    commentInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addComment(post.id, commentInput.value);
            commentInput.value = '';
        }
    });
    
    return postDiv;
}

// Add comment to post with auto comments
function addComment(postId, commentText) {
    if (!commentText.trim()) return;
    
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    if (!post.comments) {
        post.comments = [];
    }
    
    const newComment = {
        id: Date.now().toString(),
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        text: commentText,
        timestamp: new Date().toISOString()
    };
    
    post.comments.push(newComment);
    savePosts();
    renderPosts();
    
    // Trigger auto comments from friends after 3 seconds
    triggerAutoComments(postId);
    
    // Add notification for post owner
    if (post.userId !== currentUser.id) {
        addNotification({
            id: Date.now().toString(),
            type: 'comment',
            fromUserId: currentUser.id,
            fromUserName: currentUser.name,
            postId: postId,
            text: `commented on your post: "${commentText.substring(0, 30)}${commentText.length > 30 ? '...' : ''}"`,
            timestamp: new Date().toISOString(),
            read: false
        });
    }
}

// Trigger auto comments from friends
function triggerAutoComments(postId) {
    // Clear any existing timeouts for this post
    autoCommentTimeouts = autoCommentTimeouts.filter(timeout => timeout.postId !== postId);
    
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    // Get 2-4 random friends who are not the post owner or current user
    const availableFriends = friends.filter(friend => 
        friend.id !== post.userId && friend.id !== currentUser.id
    );
    
    const numComments = Math.floor(Math.random() * 3) + 2; // 2-4 comments
    const selectedFriends = [...availableFriends]
        .sort(() => 0.5 - Math.random())
        .slice(0, numComments);
    
    selectedFriends.forEach((friend, index) => {
        const timeout = setTimeout(() => {
            const randomComment = autoComments[Math.floor(Math.random() * autoComments.length)];
            
            if (!post.comments) {
                post.comments = [];
            }
            
            const autoComment = {
                id: Date.now().toString() + '-auto',
                userId: friend.id,
                userName: friend.name,
                userAvatar: friend.avatar,
                text: randomComment,
                timestamp: new Date().toISOString(),
                isAuto: true
            };
            
            post.comments.push(autoComment);
            savePosts();
            renderPosts();
            
            // Add notification for post owner
            if (post.userId !== friend.id) {
                addNotification({
                    id: Date.now().toString(),
                    type: 'comment',
                    fromUserId: friend.id,
                    fromUserName: friend.name,
                    postId: postId,
                    text: `commented on your post: "${randomComment.substring(0, 30)}${randomComment.length > 30 ? '...' : ''}"`,
                    timestamp: new Date().toISOString(),
                    read: false
                });
            }
        }, (index + 1) * 3000); // 3-second intervals
        
        autoCommentTimeouts.push({ postId, timeout });
    });
}

// Format time ago
function formatTimeAgo(date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString();
}

// Handle post reactions
function handleReaction(postId, reaction) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    // Toggle reaction
    if (post.reactions[reaction] > 0) {
        post.reactions[reaction] = 0;
    } else {
        // Reset all reactions for this user
        Object.keys(post.reactions).forEach(r => {
            post.reactions[r] = 0;
        });
        post.reactions[reaction] = 1;
    }
    
    // Save and re-render
    savePosts();
    renderPosts();
}

// Open edit modal
function openEditModal(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    currentEditPostId = postId;
    
    // Fill form with post data
    document.getElementById('edit-post-content').value = post.content;
    
    // Show modal
    editModal.classList.remove('hidden');
}

// Close edit modal
function closeEditModalFunc() {
    editModal.classList.add('hidden');
    currentEditPostId = null;
}

// Handle post editing
function handleEditPost(e) {
    e.preventDefault();
    
    if (!currentEditPostId) return;
    
    const content = document.getElementById('edit-post-content').value;
    
    if (!content.trim()) {
        alert('Post content cannot be empty');
        return;
    }
    
    // Update post
    const postIndex = posts.findIndex(p => p.id === currentEditPostId);
    if (postIndex !== -1) {
        posts[postIndex].content = content;
        
        // Save and re-render
        savePosts();
        renderPosts();
        
        // Close modal
        closeEditModalFunc();
    }
}

// Handle search
function handleSearch() {
    renderPosts();
}

// Toggle user dropdown
function toggleUserDropdown() {
    userDropdown.classList.toggle('hidden');
}

// Handle logout
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Show auth section
    authSection.classList.remove('hidden');
    appSection.classList.add('hidden');
    
    // Reset forms
    loginForm.reset();
    signupForm.reset();
    switchAuthTab('login');
}

// Toggle theme
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
}

// Messages functionality
function openMessagesModal() {
    messagesModal.classList.remove('hidden');
    updateUnreadCount();
}

function closeMessagesModalFunc() {
    messagesModal.classList.add('hidden');
    if (currentChatFriend) {
        markMessagesAsRead(currentChatFriend.id);
    }
}

function renderFriendsList() {
    friendsContainer.innerHTML = '';
    
    friends.forEach(friend => {
        const friendElement = document.createElement('div');
        friendElement.className = `friend-item ${currentChatFriend && currentChatFriend.id === friend.id ? 'active' : ''}`;
        
        const lastMessage = getLastMessage(friend.id);
        const unreadCount = getUnreadCount(friend.id);
        
        friendElement.innerHTML = `
            <div class="friend-avatar">${friend.avatar}</div>
            <div class="friend-details">
                <h4>${friend.name}</h4>
                <div class="last-message">${lastMessage || 'No messages yet'}</div>
            </div>
            ${unreadCount > 0 ? `<div class="unread-count">${unreadCount}</div>` : ''}
        `;
        
        friendElement.addEventListener('click', () => {
            openChat(friend);
        });
        
        friendsContainer.appendChild(friendElement);
    });
}

function openChat(friend) {
    currentChatFriend = friend;
    document.querySelectorAll('.friend-item').forEach(item => {
        item.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    chatContainer.classList.remove('hidden');
    noChatSelected.classList.add('hidden');
    
    renderMessages(friend.id);
    markMessagesAsRead(friend.id);
}

function renderMessages(friendId) {
    messagesList.innerHTML = '';
    
    const chatMessages = messages[friendId] || [];
    
    chatMessages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${msg.sender === currentUser.id ? 'sent' : 'received'}`;
        messageElement.innerHTML = `
            <div class="message-text">${msg.text}</div>
            <div class="message-time">${formatTimeAgo(new Date(msg.timestamp))}</div>
        `;
        messagesList.appendChild(messageElement);
    });
    
    messagesList.scrollTop = messagesList.scrollHeight;
}

function sendMessage() {
    if (!currentChatFriend || !messageInput.value.trim()) return;
    
    const messageText = messageInput.value.trim();
    const friendId = currentChatFriend.id;
    
    // Initialize messages array for this friend if it doesn't exist
    if (!messages[friendId]) {
        messages[friendId] = [];
    }
    
    // Add new message
    const newMessage = {
        id: Date.now().toString(),
        sender: currentUser.id,
        text: messageText,
        timestamp: new Date().toISOString(),
        read: false
    };
    
    messages[friendId].push(newMessage);
    
    // Save messages
    localStorage.setItem('messages', JSON.stringify(messages));
    
    // Simulate reply after 1-3 seconds
    setTimeout(() => {
        const replies = [
            "Hello! How are you?",
            "I'm good, thanks for asking!",
            "What's going on these days?",
            "That's interesting!",
            "Let's catch up soon!",
            "How's everything going?",
            "I'm doing great, thanks!",
            "What are you up to?",
            "That sounds awesome!",
            "We should meet sometime!"
        ];
        
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        
        const replyMessage = {
            id: Date.now().toString() + 'reply',
            sender: friendId,
            text: randomReply,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        messages[friendId].push(replyMessage);
        localStorage.setItem('messages', JSON.stringify(messages));
        
        if (!messagesModal.classList.contains('hidden')) {
            renderMessages(friendId);
            markMessagesAsRead(friendId);
        } else {
            updateUnreadCount();
        }
    }, 1000 + Math.random() * 2000);
    
    // Clear input and render messages
    messageInput.value = '';
    renderMessages(friendId);
}

function getLastMessage(friendId) {
    const chatMessages = messages[friendId];
    if (!chatMessages || chatMessages.length === 0) return null;
    return chatMessages[chatMessages.length - 1].text;
}

function getUnreadCount(friendId) {
    const chatMessages = messages[friendId];
    if (!chatMessages) return 0;
    return chatMessages.filter(msg => msg.sender === friendId && !msg.read).length;
}

function markMessagesAsRead(friendId) {
    if (messages[friendId]) {
        messages[friendId].forEach(msg => {
            if (msg.sender === friendId) {
                msg.read = true;
            }
        });
        localStorage.setItem('messages', JSON.stringify(messages));
        updateUnreadCount();
    }
}

function updateUnreadCount() {
    let totalUnread = 0;
    
    friends.forEach(friend => {
        totalUnread += getUnreadCount(friend.id);
    });
    
    if (totalUnread > 0) {
        messageNotification.textContent = totalUnread;
        messageNotification.classList.remove('hidden');
    } else {
        messageNotification.classList.add('hidden');
    }
}

// Groups functionality
function openGroupsModal() {
    groupsModal.classList.remove('hidden');
    renderGroups();
    updateGroupNotification();
}

function closeGroupsModalFunc() {
    groupsModal.classList.add('hidden');
    currentGroup = null;
    groupChatContainer.classList.add('hidden');
}

function renderGroups() {
    groupsGrid.innerHTML = '';
    
    if (groups.length === 0) {
        groupsGrid.innerHTML = `
            <div class="no-groups">
                <i class="fas fa-users"></i>
                <p>No groups yet. Create your first group!</p>
            </div>
        `;
        return;
    }
    
    groups.forEach(group => {
        const groupElement = document.createElement('div');
        groupElement.className = 'group-item';
        groupElement.innerHTML = `
            <div class="group-avatar">${group.name.charAt(0)}</div>
            <div class="group-details">
                <h4>${group.name}</h4>
                <div class="group-members">${group.members.length} members</div>
            </div>
        `;
        
        groupElement.addEventListener('click', () => {
            openGroupChat(group);
        });
        
        groupsGrid.appendChild(groupElement);
    });
}

function openGroupChat(group) {
    currentGroup = group;
    groupChatContainer.classList.remove('hidden');
    
    document.getElementById('group-chat-avatar').textContent = group.name.charAt(0);
    document.getElementById('group-chat-name').textContent = group.name;
    document.getElementById('group-chat-members').textContent = `${group.members.length} members`;
    
    renderGroupMessages(group.id);
}

function renderGroupMessages(groupId) {
    groupMessagesList.innerHTML = '';
    
    const group = groups.find(g => g.id === groupId);
    if (!group || !group.messages) return;
    
    group.messages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = `group-message ${msg.sender === currentUser.id ? 'sent' : 'received'}`;
        
        const sender = msg.sender === currentUser.id ? currentUser : 
                      friends.find(f => f.id === msg.sender) || 
                      { name: 'Unknown User', avatar: '?' };
        
        messageElement.innerHTML = `
            ${msg.sender !== currentUser.id ? `<div class="group-message-sender">${sender.name}</div>` : ''}
            <div class="message-text">${msg.text}</div>
            <div class="message-time">${formatTimeAgo(new Date(msg.timestamp))}</div>
        `;
        
        groupMessagesList.appendChild(messageElement);
    });
    
    groupMessagesList.scrollTop = groupMessagesList.scrollHeight;
}

function sendGroupMessageFunc() {
    if (!currentGroup || !groupMessageInput.value.trim()) return;
    
    const messageText = groupMessageInput.value.trim();
    
    // Initialize messages array for this group if it doesn't exist
    if (!currentGroup.messages) {
        currentGroup.messages = [];
    }
    
    // Add new message
    const newMessage = {
        id: Date.now().toString(),
        sender: currentUser.id,
        text: messageText,
        timestamp: new Date().toISOString()
    };
    
    currentGroup.messages.push(newMessage);
    
    // Save groups
    localStorage.setItem('groups', JSON.stringify(groups));
    
    // Render messages
    renderGroupMessages(currentGroup.id);
    
    // Clear input
    groupMessageInput.value = '';
    
    // Add notifications for group members (except sender)
    currentGroup.members.forEach(memberId => {
        if (memberId !== currentUser.id) {
            addNotification({
                id: Date.now().toString() + memberId,
                type: 'group_message',
                fromUserId: currentUser.id,
                fromUserName: currentUser.name,
                groupId: currentGroup.id,
                groupName: currentGroup.name,
                text: `sent a message in ${currentGroup.name}`,
                timestamp: new Date().toISOString(),
                read: false
            });
        }
    });
}

// Create group functionality
function openCreateGroupModal() {
    createGroupModal.classList.remove('hidden');
    renderFriendsSelection();
}

function closeCreateGroupModalFunc() {
    createGroupModal.classList.add('hidden');
    createGroupForm.reset();
}

function renderFriendsSelection() {
    friendsSelection.innerHTML = '';
    
    friends.forEach(friend => {
        const friendElement = document.createElement('div');
        friendElement.className = 'friend-checkbox';
        friendElement.innerHTML = `
            <input type="checkbox" id="friend-${friend.id}" value="${friend.id}">
            <label for="friend-${friend.id}">
                <div class="friend-avatar">${friend.avatar}</div>
                <div class="friend-details">
                    <h4>${friend.name}</h4>
                    <div class="friend-bio">${friend.bio}</div>
                </div>
            </label>
        `;
        
        friendsSelection.appendChild(friendElement);
    });
}

function handleCreateGroup(e) {
    e.preventDefault();
    
    const groupName = document.getElementById('group-name').value;
    const groupDescription = document.getElementById('group-description').value;
    
    if (!groupName.trim()) {
        alert('Please enter a group name');
        return;
    }
    
    // Get selected friends
    const selectedFriends = [];
    document.querySelectorAll('#friends-selection input[type="checkbox"]:checked').forEach(checkbox => {
        selectedFriends.push(checkbox.value);
    });
    
    // Create new group
    const newGroup = {
        id: Date.now().toString(),
        name: groupName,
        description: groupDescription,
        createdBy: currentUser.id,
        createdAt: new Date().toISOString(),
        members: [currentUser.id, ...selectedFriends],
        messages: []
    };
    
    groups.push(newGroup);
    localStorage.setItem('groups', JSON.stringify(groups));
    
    // Add notifications for invited friends
    selectedFriends.forEach(friendId => {
        addNotification({
            id: Date.now().toString() + friendId,
            type: 'group_invite',
            fromUserId: currentUser.id,
            fromUserName: currentUser.name,
            groupId: newGroup.id,
            groupName: newGroup.name,
            text: `added you to group "${newGroup.name}"`,
            timestamp: new Date().toISOString(),
            read: false
        });
    });
    
    closeCreateGroupModalFunc();
    renderGroups();
    updateProfileStats();
}

function updateGroupNotification() {
    const unreadGroupMessages = groups.reduce((count, group) => {
        if (group.messages) {
            const lastMessage = group.messages[group.messages.length - 1];
            if (lastMessage && lastMessage.sender !== currentUser.id) {
                return count + 1;
            }
        }
        return count;
    }, 0);
    
    if (unreadGroupMessages > 0) {
        groupNotification.textContent = unreadGroupMessages;
        groupNotification.classList.remove('hidden');
    } else {
        groupNotification.classList.add('hidden');
    }
}

// Notifications functionality
function openNotificationsModal() {
    notificationsModal.classList.remove('hidden');
    renderNotifications();
    markAllNotificationsAsRead();
}

function closeNotificationsModalFunc() {
    notificationsModal.classList.add('hidden');
}

function renderNotifications() {
    notificationsList.innerHTML = '';
    
    if (notifications.length === 0) {
        notificationsList.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <p>No notifications yet</p>
            </div>
        `;
        return;
    }
    
    // Show latest notifications first
    const sortedNotifications = [...notifications].sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
    );
    
    sortedNotifications.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification-item ${notification.read ? '' : 'unread'}`;
        
        const fromUser = friends.find(f => f.id === notification.fromUserId) || 
                        { name: notification.fromUserName, avatar: '?' };
        
        notificationElement.innerHTML = `
            <div class="notification-avatar">${fromUser.avatar}</div>
            <div class="notification-content">
                <div class="notification-text">
                    <strong>${fromUser.name}</strong> ${notification.text}
                </div>
                <div class="notification-time">${formatTimeAgo(new Date(notification.timestamp))}</div>
            </div>
        `;
        
        notificationElement.addEventListener('click', () => {
            handleNotificationClick(notification);
        });
        
        notificationsList.appendChild(notificationElement);
    });
}

function addNotification(notification) {
    notifications.unshift(notification);
    localStorage.setItem('notifications', JSON.stringify(notifications));
    updateNotificationBadge();
}

function markAllNotificationsAsRead() {
    notifications.forEach(notification => {
        notification.read = true;
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));
    updateNotificationBadge();
}

function handleNotificationClick(notification) {
    // Mark as read
    notification.read = true;
    localStorage.setItem('notifications', JSON.stringify(notifications));
    updateNotificationBadge();
    
    // Handle different notification types
    switch (notification.type) {
        case 'comment':
            closeNotificationsModalFunc();
            break;
        case 'group_invite':
        case 'group_message':
            openGroupsModal();
            if (notification.groupId) {
                const group = groups.find(g => g.id === notification.groupId);
                if (group) {
                    openGroupChat(group);
                }
            }
            break;
    }
}

function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    if (unreadCount > 0) {
        notificationBadge.textContent = unreadCount;
        notificationBadge.classList.remove('hidden');
    } else {
        notificationBadge.classList.add('hidden');
    }
}

// Profile functionality
function openProfileModal() {
    profileModal.classList.remove('hidden');
    loadProfileData();
    renderProfilePosts();
}

function closeProfileModalFunc() {
    profileModal.classList.add('hidden');
    cancelBioEdit();
}

function loadProfileData() {
    profileName.textContent = currentUser.name;
    profileUsername.textContent = `@${currentUser.username}`;
    profileBio.textContent = currentUser.bio;
    
    // Load profile picture
    if (currentUser.profilePic) {
        profileAvatarImg.src = currentUser.profilePic;
        profileAvatarImg.classList.remove('hidden');
        userAvatarImg.src = currentUser.profilePic;
        userAvatarImg.classList.remove('hidden');
        userAvatar.classList.add('hidden');
    } else {
        profileAvatarImg.classList.add('hidden');
        userAvatarImg.classList.add('hidden');
        userAvatar.classList.remove('hidden');
        userAvatar.textContent = currentUser.avatar;
    }
    
    updateProfileStats();
}

function startBioEdit() {
    bioInput.value = currentUser.bio;
    document.querySelector('.bio-content').classList.add('hidden');
    bioEdit.classList.remove('hidden');
    bioInput.focus();
}

function cancelBioEdit() {
    document.querySelector('.bio-content').classList.remove('hidden');
    bioEdit.classList.add('hidden');
}

function saveBioEdit() {
    const newBio = bioInput.value.trim();
    currentUser.bio = newBio || "Welcome to my profile! 👋";
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));
    
    profileBio.textContent = currentUser.bio;
    cancelBioEdit();
}

function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentUser.profilePic = e.target.result;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            localStorage.setItem('users', JSON.stringify(users));
            loadProfileData();
        };
        reader.readAsDataURL(file);
    }
}

function renderProfilePosts() {
    profilePosts.innerHTML = '';
    
    const userPosts = posts.filter(post => post.userId === currentUser.id);
    
    if (userPosts.length === 0) {
        profilePosts.innerHTML = `
            <div class="no-posts">
                <i class="fas fa-feather"></i>
                <p>You haven't posted anything yet</p>
            </div>
        `;
        return;
    }
    
    userPosts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'profile-post';
        postElement.innerHTML = `
            <div class="profile-post-content">
                <p>${post.content}</p>
                ${post.mediaUrl ? `
                    ${post.mediaType === 'image' ? 
                        `<img src="${post.mediaUrl}" alt="Post media" class="profile-post-media">` : 
                        `<video src="${post.mediaUrl}" controls class="profile-post-media"></video>`
                    }
                ` : ''}
                <div class="profile-post-stats">
                    <span><i class="fas fa-heart"></i> ${Object.values(post.reactions).reduce((sum, count) => sum + count, 0)}</span>
                    <span><i class="fas fa-comment"></i> ${post.comments ? post.comments.length : 0}</span>
                    <span class="post-time">${formatTimeAgo(new Date(post.timestamp))}</span>
                </div>
            </div>
        `;
        
        profilePosts.appendChild(postElement);
    });
}

function updateProfileStats() {
    const userPostsCount = posts.filter(post => post.userId === currentUser.id).length;
    const userGroupsCount = groups.filter(group => group.members.includes(currentUser.id)).length;
    
    postsCount.textContent = userPostsCount;
    friendsCount.textContent = friends.length;
    groupsCount.textContent = userGroupsCount;
}

// Save posts to localStorage
function savePosts() {
    localStorage.setItem('posts', JSON.stringify(posts));
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);