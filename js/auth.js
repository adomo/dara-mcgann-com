// Authentication Service
class AuthService {
    constructor() {
        // Replace with your actual Google OAuth Client ID
        this.clientId = 'YOUR_GOOGLE_CLIENT_ID.googleusercontent.com';
        this.authorizedEmail = 'your.email@gmail.com'; // Replace with your Gmail
        this.currentUser = null;
        this.isAuthenticated = false;
    }

    // Initialize Google Sign-In
    async init() {
        return new Promise((resolve, reject) => {
            // Load Google Sign-In API
            if (window.google && window.google.accounts) {
                this.initializeGoogleSignIn();
                resolve();
                return;
            }

            // Load the Google API script
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            script.onload = () => {
                this.initializeGoogleSignIn();
                resolve();
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    initializeGoogleSignIn() {
        // Check if user is already logged in
        const savedToken = localStorage.getItem('auth_token');
        const savedUser = localStorage.getItem('auth_user');
        
        if (savedToken && savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.isAuthenticated = true;
            this.validateStoredToken(savedToken);
        }

        // Initialize Google Sign-In
        google.accounts.id.initialize({
            client_id: this.clientId,
            callback: this.handleCredentialResponse.bind(this),
            auto_select: false,
            cancel_on_tap_outside: false
        });
    }

    // Handle Google Sign-In response
    async handleCredentialResponse(response) {
        try {
            // Decode the JWT token
            const userInfo = this.parseJWT(response.credential);
            
            // Check if the email is authorized
            if (userInfo.email !== this.authorizedEmail) {
                throw new Error('Unauthorized email address');
            }

            // Set user as authenticated
            this.currentUser = {
                id: userInfo.sub,
                email: userInfo.email,
                name: userInfo.name,
                picture: userInfo.picture,
                loginTime: Date.now()
            };
            
            this.isAuthenticated = true;

            // Store authentication info
            localStorage.setItem('auth_token', response.credential);
            localStorage.setItem('auth_user', JSON.stringify(this.currentUser));

            // Trigger auth success event
            this.dispatchAuthEvent('login', this.currentUser);
            
            // Redirect to admin if on login page
            if (window.location.pathname.includes('login.html')) {
                window.location.href = 'index.html';
            }

        } catch (error) {
            console.error('Authentication error:', error);
            this.handleAuthError(error.message);
        }
    }

    // Parse JWT token
    parseJWT(token) {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            
            return JSON.parse(jsonPayload);
        } catch (error) {
            throw new Error('Invalid token format');
        }
    }

    // Validate stored token (simplified - in production, verify with Google)
    async validateStoredToken(token) {
        try {
            const userInfo = this.parseJWT(token);
            
            // Check if token is expired (Google JWT tokens typically expire after 1 hour)
            const now = Date.now() / 1000;
            if (userInfo.exp && userInfo.exp < now) {
                throw new Error('Token expired');
            }

            // Check if email still matches
            if (userInfo.email !== this.authorizedEmail) {
                throw new Error('Unauthorized email');
            }

        } catch (error) {
            console.error('Token validation failed:', error);
            this.logout();
        }
    }

    // Render Google Sign-In button
    renderSignInButton(containerId, options = {}) {
        const defaultOptions = {
            theme: 'outline',
            size: 'large',
            text: 'signin_with',
            shape: 'rectangular',
            logo_alignment: 'left'
        };

        const buttonOptions = { ...defaultOptions, ...options };

        google.accounts.id.renderButton(
            document.getElementById(containerId),
            buttonOptions
        );
    }

    // Check if user is authenticated
    checkAuth() {
        return this.isAuthenticated && this.currentUser;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Logout
    logout() {
        this.isAuthenticated = false;
        this.currentUser = null;
        
        // Clear stored auth data
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        
        // Sign out from Google
        if (window.google && google.accounts && google.accounts.id) {
            google.accounts.id.disableAutoSelect();
        }

        // Trigger logout event
        this.dispatchAuthEvent('logout');
        
        // Redirect to login page if on admin page
        if (window.location.pathname.includes('admin')) {
            window.location.href = 'login.html';
        }
    }

    // Handle authentication errors
    handleAuthError(message) {
        this.showAuthError(message);
        this.logout();
    }

    // Show authentication error
    showAuthError(message) {
        // Create error message element
        const errorEl = document.createElement('div');
        errorEl.className = 'auth-error';
        errorEl.innerHTML = `
            <div class="auth-error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Add styles
        errorEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-orange);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(errorEl);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorEl.parentNode) {
                errorEl.remove();
            }
        }, 5000);
    }

    // Dispatch authentication events
    dispatchAuthEvent(type, data = null) {
        const event = new CustomEvent(`auth:${type}`, { 
            detail: data 
        });
        window.dispatchEvent(event);
    }

    // Require authentication (redirect to login if not authenticated)
    requireAuth() {
        if (!this.checkAuth()) {
            // Store the current page to redirect back after login
            sessionStorage.setItem('auth_redirect', window.location.pathname);
            window.location.href = '/admin/login.html';
            return false;
        }
        return true;
    }

    // Handle redirect after login
    handlePostLoginRedirect() {
        const redirectPath = sessionStorage.getItem('auth_redirect');
        if (redirectPath) {
            sessionStorage.removeItem('auth_redirect');
            window.location.href = redirectPath;
        }
    }
}

// Create global auth service instance
const authService = new AuthService();

// Initialize auth service when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await authService.init();
        
        // Handle post-login redirects
        if (authService.checkAuth()) {
            authService.handlePostLoginRedirect();
        }
    } catch (error) {
        console.error('Failed to initialize auth service:', error);
    }
});

// Make auth service available globally
window.authService = authService;

// Export for modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthService;
}