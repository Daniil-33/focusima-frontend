export const en = {
    translation: {
        // App
        app: {
            name: 'Focusima',
            tagline: 'Focus on what matters',
        },

        // Navigation
        nav: {
            accessControl: 'Access Control',
            tabControl: 'Tab Limits',
            analytics: 'Analytics',
            settings: 'Settings',
        },

        // Page Titles
        pages: {
            accessControl: 'Access Control',
            analytics: 'Analytics',
            settings: 'Settings',
            login: 'Sign In',
            register: 'Sign Up',
        },

        // Access Control Module
        accessControl: {
            header: {
                title: 'Website Blocking Control',
                subtitle: 'Manage blocked categories and custom rules',
                lockButton: 'Lock',
                unlockButton: 'Unlock',
            },
            lockBanner: {
                title: '🔒 Blocking is active',
                description: 'Selected categories and rules are currently being blocked',
                action: 'Unlock',
            },
            categories: {
                title: 'Website Categories',
                social: 'Social Networks',
                entertainment: 'Entertainment',
                news: 'News',
                shopping: 'Online Shopping',
                games: 'Games',
            },
            rules: {
                title: 'Custom Rules',
                subtitle: 'Create your own blocking rules',
                addButton: 'Add Rule',
                empty: {
                    title: 'No custom rules yet',
                    description: 'Create your first rule to block specific websites',
                    action: 'Create Rule',
                },
                types: {
                    block: 'Block',
                    exception: 'Exception',
                },
            },
            modal: {
                lock: {
                    title: 'Lock Blocking',
                    description: 'Choose how long to lock the blocking settings',
                    presets: {
                        '30min': '30 minutes',
                        '1hour': '1 hour',
                        '2hours': '2 hours',
                        '4hours': '4 hours',
                        today: 'Until end of day',
                        custom: 'Custom time',
                    },
                    confirmButton: 'Lock',
                    cancelButton: 'Cancel',
                },
                rule: {
                    createTitle: 'Create Rule',
                    editTitle: 'Edit Rule',
                    name: {
                        label: 'Rule Name',
                        placeholder: 'e.g., Block Facebook',
                    },
                    description: {
                        label: 'Description (optional)',
                        placeholder: 'Why do you need this rule?',
                    },
                    type: {
                        label: 'Rule Type',
                        block: 'Block',
                        exception: 'Exception',
                    },
                    role: {
                        label: 'Match Type',
                        url: 'Full URL',
                        regex: 'Regular Expression',
                    },
                    pattern: {
                        label: 'Pattern',
                        placeholder: 'e.g., facebook.com',
                    },
                    enabled: 'Enable rule immediately',
                    saveButton: 'Save',
                    cancelButton: 'Cancel',
                },
                confirm: {
                    title: 'Confirm Action',
                    deleteRule: 'Are you sure you want to delete this rule?',
                    yes: 'Yes',
                    no: 'No',
                },
            },
        },

        // Analytics (Coming Soon)
        analytics: {
            title: 'Analytics',
            subtitle: 'Usage statistics and productivity',
            comingSoon: {
                title: 'Coming Soon',
                description: 'Analytics module is under development',
            },
        },

        // Settings (Coming Soon)
        settings: {
            title: 'Settings',
            subtitle: 'Application and extension settings',
            comingSoon: {
                title: 'Coming Soon',
                description: 'Settings module is under development',
            },
        },

        // Common UI
        common: {
            save: 'Save',
            cancel: 'Cancel',
            delete: 'Delete',
            edit: 'Edit',
            close: 'Close',
            confirm: 'Confirm',
            back: 'Back',
            next: 'Next',
            loading: 'Loading...',
            error: 'Error',
            success: 'Success',
            enabled: 'Enabled',
            disabled: 'Disabled',
        },

        // Theme
        theme: {
            light: 'Light',
            dark: 'Dark',
            toggle: 'Toggle theme',
        },

        // Language
        language: {
            en: 'English',
            ru: 'Русский',
            toggle: 'Change language',
        },

        // Auth Module
        auth: {
            // Login
            login: {
                title: 'Welcome Back',
                subtitle: 'Sign in to your account to continue',
                emailLabel: 'Email',
                emailPlaceholder: 'Enter your email',
                passwordLabel: 'Password',
                passwordPlaceholder: 'Enter your password',
                rememberMe: 'Remember me',
                forgotPassword: 'Forgot password?',
                submitButton: 'Sign In',
                loading: 'Signing in...',
                noAccount: "Don't have an account?",
                signUpLink: 'Sign Up',
                or: 'Or continue with',
                googleButton: 'Continue with Google',
                githubButton: 'Continue with GitHub',
            },
            // Register
            register: {
                title: 'Create Account',
                subtitle: 'Sign up to get started with Focusima',
                nameLabel: 'Full Name',
                namePlaceholder: 'Enter your full name',
                emailLabel: 'Email',
                emailPlaceholder: 'Enter your email',
                passwordLabel: 'Password',
                passwordPlaceholder: 'Create a password',
                confirmPasswordLabel: 'Confirm Password',
                confirmPasswordPlaceholder: 'Confirm your password',
                agreeToTerms: 'I agree to the',
                termsLink: 'Terms of Service',
                and: 'and',
                privacyLink: 'Privacy Policy',
                submitButton: 'Create Account',
                loading: 'Creating account...',
                haveAccount: 'Already have an account?',
                signInLink: 'Sign In',
                or: 'Or sign up with',
                googleButton: 'Sign up with Google',
                githubButton: 'Sign up with GitHub',
            },
            // Validation
            validation: {
                emailRequired: 'Email is required',
                emailInvalid: 'Invalid email address',
                passwordRequired: 'Password is required',
                passwordTooShort: 'Password must be at least 8 characters',
                passwordsDontMatch: "Passwords don't match",
                nameRequired: 'Name is required',
                nameTooShort: 'Name must be at least 2 characters',
                termsRequired: 'You must agree to the terms',
            },
            // Success messages
            success: {
                loginSuccess: 'Successfully signed in!',
                registerSuccess: 'Account created successfully!',
                logoutSuccess: 'Successfully signed out!',
            },
            // Error messages
            error: {
                loginFailed: 'Login failed',
                registerFailed: 'Registration failed',
                genericError: 'Something went wrong. Please try again.',
                emailTaken: 'Email is already taken',
                networkError: 'Network error. Please try again.',
                unknownError: 'An unexpected error occurred',
            },
            // OAuth callback
            callback: {
                processing: 'Processing authentication...',
                success: 'Authentication successful!',
                error: 'Authentication failed. Please try again.',
            },
        },
    },
};
