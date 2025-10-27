// API Service for Campus Companion Frontend
// This file handles all communication with the backend

class CampusCompanionAPI {
    constructor() {
        this.baseURL = 'http://localhost:8080';
        this.apiEndpoints = {
            test: '/api/test',
            users: '/user',
            departments: '/department',
            procedures: '/procedure',
            faqs: '/faq',
            tips: '/tip'
        };
    }

    // Generic API call method
    async makeRequest(endpoint, method = 'GET', data = null) {
        try {
            const url = `${this.baseURL}${endpoint}`;
            const options = {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include' // Include cookies for session management
            };

            if (data && (method === 'POST' || method === 'PUT')) {
                options.body = JSON.stringify(data);
            }

            const response = await fetch(url, options);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Test connection to backend
    async testConnection() {
        try {
            const response = await this.makeRequest(this.apiEndpoints.test);
            console.log('Backend connection test:', response);
            return response;
        } catch (error) {
            console.error('Backend connection test failed:', error);
            throw error;
        }
    }

    // User Management APIs
    async loginUser(username, password) {
        const formData = new FormData();
        formData.append('action', 'login');
        formData.append('username', username);
        formData.append('password', password);

        try {
            const response = await fetch(`${this.baseURL}/user`, {
                method: 'POST',
                body: formData
            });
            return await response.text();
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    }

    async registerUser(userData) {
        const formData = new FormData();
        formData.append('action', 'register');
        formData.append('username', userData.username);
        formData.append('email', userData.email);
        formData.append('password', userData.password);
        formData.append('firstName', userData.firstName);
        formData.append('lastName', userData.lastName);
        formData.append('phoneNumber', userData.phoneNumber);
        formData.append('role', userData.role);

        try {
            const response = await fetch(`${this.baseURL}/user`, {
                method: 'POST',
                body: formData
            });
            return await response.text();
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    }

    async getAllUsers() {
        return await this.makeRequest(`${this.apiEndpoints.users}?action=list`);
    }

    // Department Management APIs
    async getAllDepartments() {
        try {
            const response = await fetch(`${this.baseURL}/data/departments`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to fetch departments:', error);
            return [];
        }
    }

    async getDepartmentById(id) {
        return await this.makeRequest(`${this.apiEndpoints.departments}?action=view&id=${id}`);
    }

    // Procedure Management APIs
    async getAllProcedures() {
        try {
            const response = await fetch(`${this.baseURL}/data/procedures`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to fetch procedures:', error);
            return [];
        }
    }

    async getProceduresByCategory(category) {
        try {
            const response = await fetch(`${this.baseURL}/procedure?action=category&category=${category}`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to fetch procedures by category:', error);
            return [];
        }
    }

    // FAQ Management APIs
    async getAllFAQs() {
        try {
            const response = await fetch(`${this.baseURL}/data/faqs`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to fetch FAQs:', error);
            return [];
        }
    }

    async searchFAQs(searchTerm) {
        try {
            const response = await fetch(`${this.baseURL}/faq?action=search&q=${encodeURIComponent(searchTerm)}`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to search FAQs:', error);
            return [];
        }
    }

    // Tips Management APIs
    async getAllTips() {
        try {
            const response = await fetch(`${this.baseURL}/data/tips`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to fetch tips:', error);
            return [];
        }
    }

    async getTipsByCategory(category) {
        try {
            const response = await fetch(`${this.baseURL}/tip?action=category&category=${category}`);
            if (response.ok) {
                return await response.json();
            }
            return [];
        } catch (error) {
            console.error('Failed to fetch tips by category:', error);
            return [];
        }
    }

    // Utility methods
    async checkBackendConnection() {
        try {
            const response = await fetch(`${this.baseURL}/health`);
            return response.ok;
        } catch (error) {
            console.error('Backend connection check failed:', error);
            return false;
        }
    }

    // Error handling
    handleError(error, context) {
        console.error(`Error in ${context}:`, error);
        // You can add user-friendly error messages here
        return {
            success: false,
            message: `Failed to ${context}. Please try again.`
        };
    }
}

// Create global API instance
window.CampusAPI = new CampusCompanionAPI();

// Utility functions for easy use
window.loadDepartments = async function() {
    try {
        const departments = await window.CampusAPI.getAllDepartments();
        displayDepartments(departments);
    } catch (error) {
        console.error('Failed to load departments:', error);
        // Fallback to static content
    }
};

window.loadProcedures = async function() {
    try {
        const procedures = await window.CampusAPI.getAllProcedures();
        displayProcedures(procedures);
    } catch (error) {
        console.error('Failed to load procedures:', error);
        // Fallback to static content
    }
};

window.loadFAQs = async function() {
    try {
        const faqs = await window.CampusAPI.getAllFAQs();
        displayFAQs(faqs);
    } catch (error) {
        console.error('Failed to load FAQs:', error);
        // Fallback to static content
    }
};

window.loadTips = async function() {
    try {
        const tips = await window.CampusAPI.getAllTips();
        displayTips(tips);
    } catch (error) {
        console.error('Failed to load tips:', error);
        // Fallback to static content
    }
};

// Display functions (you'll need to implement these based on your HTML structure)
function displayDepartments(departments) {
    // Implementation depends on your HTML structure
    console.log('Departments loaded:', departments);
}

function displayProcedures(procedures) {
    // Implementation depends on your HTML structure
    console.log('Procedures loaded:', procedures);
}

function displayFAQs(faqs) {
    // Implementation depends on your HTML structure
    console.log('FAQs loaded:', faqs);
}

function displayTips(tips) {
    // Implementation depends on your HTML structure
    console.log('Tips loaded:', tips);
}
