export const ru = {
    translation: {
        // App
        app: {
            name: 'Focusima',
            tagline: 'Фокус на важном',
        },

        // Navigation
        nav: {
            accessControl: 'Контроль доступа',
            tabControl: 'Лимиты вкладок',
            analytics: 'Аналитика',
            settings: 'Настройки',
        },

        // Page Titles
        pages: {
            accessControl: 'Управление доступом',
            analytics: 'Аналитика',
            settings: 'Настройки',
            login: 'Вход',
            register: 'Регистрация',
        },

        // Access Control Module
        accessControl: {
            header: {
                title: 'Управление блокировкой сайтов',
                subtitle: 'Настройте заблокированные категории и пользовательские правила',
                lockButton: 'Заблокировать',
                unlockButton: 'Разблокировать',
            },
            lockBanner: {
                title: '🔒 Блокировка активна',
                description: 'Выбранные категории и правила сейчас блокируются',
                action: 'Разблокировать',
            },
            categories: {
                title: 'Категории сайтов',
                social: 'Социальные сети',
                entertainment: 'Развлечения',
                news: 'Новости',
                shopping: 'Интернет-магазины',
                games: 'Игры',
            },
            rules: {
                title: 'Пользовательские правила',
                subtitle: 'Создайте собственные правила блокировки',
                addButton: 'Добавить правило',
                empty: {
                    title: 'Пока нет пользовательских правил',
                    description: 'Создайте первое правило для блокировки конкретных сайтов',
                    action: 'Создать правило',
                },
                types: {
                    block: 'Блокировка',
                    exception: 'Исключение',
                },
            },
            modal: {
                lock: {
                    title: 'Заблокировать настройки',
                    description: 'Выберите, на какое время заблокировать настройки',
                    presets: {
                        '30min': '30 минут',
                        '1hour': '1 час',
                        '2hours': '2 часа',
                        '4hours': '4 часа',
                        today: 'До конца дня',
                        custom: 'Свое время',
                    },
                    confirmButton: 'Заблокировать',
                    cancelButton: 'Отмена',
                },
                rule: {
                    createTitle: 'Создать правило',
                    editTitle: 'Редактировать правило',
                    name: {
                        label: 'Название правила',
                        placeholder: 'например, Заблокировать Facebook',
                    },
                    description: {
                        label: 'Описание (необязательно)',
                        placeholder: 'Зачем вам это правило?',
                    },
                    type: {
                        label: 'Тип правила',
                        block: 'Блокировка',
                        exception: 'Исключение',
                    },
                    role: {
                        label: 'Тип соответствия',
                        url: 'Полный URL',
                        regex: 'Регулярное выражение',
                    },
                    pattern: {
                        label: 'Шаблон',
                        placeholder: 'например, facebook.com',
                    },
                    enabled: 'Включить правило сразу',
                    saveButton: 'Сохранить',
                    cancelButton: 'Отмена',
                },
                confirm: {
                    title: 'Подтверждение действия',
                    deleteRule: 'Вы уверены, что хотите удалить это правило?',
                    yes: 'Да',
                    no: 'Нет',
                },
            },
        },

        // Analytics (Coming Soon)
        analytics: {
            title: 'Аналитика',
            subtitle: 'Статистика использования и продуктивности',
            comingSoon: {
                title: 'Скоро',
                description: 'Модуль аналитики в разработке',
            },
        },

        // Settings (Coming Soon)
        settings: {
            title: 'Настройки',
            subtitle: 'Настройки приложения и расширения',
            comingSoon: {
                title: 'Скоро',
                description: 'Модуль настроек в разработке',
            },
        },

        // Common UI
        common: {
            save: 'Сохранить',
            cancel: 'Отмена',
            delete: 'Удалить',
            edit: 'Редактировать',
            close: 'Закрыть',
            confirm: 'Подтвердить',
            back: 'Назад',
            next: 'Далее',
            loading: 'Загрузка...',
            error: 'Ошибка',
            success: 'Успешно',
            enabled: 'Включено',
            disabled: 'Выключено',
        },

        // Theme
        theme: {
            light: 'Светлая',
            dark: 'Темная',
            toggle: 'Переключить тему',
        },

        // Language
        language: {
            en: 'English',
            ru: 'Русский',
            toggle: 'Сменить язык',
        },

        // Auth Module
        auth: {
            // Login
            login: {
                title: 'С возвращением',
                subtitle: 'Войдите в свой аккаунт чтобы продолжить',
                emailLabel: 'Email',
                emailPlaceholder: 'Введите ваш email',
                passwordLabel: 'Пароль',
                passwordPlaceholder: 'Введите пароль',
                rememberMe: 'Запомнить меня',
                forgotPassword: 'Забыли пароль?',
                submitButton: 'Войти',
                loading: 'Входим...',
                noAccount: 'Нет аккаунта?',
                signUpLink: 'Зарегистрироваться',
                or: 'Или войти через',
                googleButton: 'Войти через Google',
                githubButton: 'Войти через GitHub',
            },
            // Register
            register: {
                title: 'Создать аккаунт',
                subtitle: 'Зарегистрируйтесь чтобы начать использовать Focusima',
                nameLabel: 'Полное имя',
                namePlaceholder: 'Введите ваше имя',
                emailLabel: 'Email',
                emailPlaceholder: 'Введите ваш email',
                passwordLabel: 'Пароль',
                passwordPlaceholder: 'Создайте пароль',
                confirmPasswordLabel: 'Подтвердите пароль',
                confirmPasswordPlaceholder: 'Подтвердите ваш пароль',
                agreeToTerms: 'Я согласен с',
                termsLink: 'Условиями использования',
                and: 'и',
                privacyLink: 'Политикой конфиденциальности',
                submitButton: 'Создать аккаунт',
                loading: 'Создаем аккаунт...',
                haveAccount: 'Уже есть аккаунт?',
                signInLink: 'Войти',
                or: 'Или зарегистрироваться через',
                googleButton: 'Зарегистрироваться через Google',
                githubButton: 'Зарегистрироваться через GitHub',
            },
            // Validation
            validation: {
                emailRequired: 'Email обязателен',
                emailInvalid: 'Неверный email адрес',
                passwordRequired: 'Пароль обязателен',
                passwordTooShort: 'Пароль должен быть не менее 8 символов',
                passwordsDontMatch: 'Пароли не совпадают',
                nameRequired: 'Имя обязательно',
                nameTooShort: 'Имя должно быть не менее 2 символов',
                termsRequired: 'Вы должны согласиться с условиями',
            },
            // Success messages
            success: {
                loginSuccess: 'Успешный вход!',
                registerSuccess: 'Аккаунт успешно создан!',
                logoutSuccess: 'Вы успешно вышли!',
            },
            // Error messages
            error: {
                loginFailed: 'Ошибка входа',
                registerFailed: 'Ошибка регистрации',
                genericError: 'Что-то пошло не так. Попробуйте еще раз.',
                emailTaken: 'Email уже занят',
                networkError: 'Ошибка сети. Попробуйте еще раз.',
                unknownError: 'Произошла неожиданная ошибка',
            },
            // OAuth callback
            callback: {
                processing: 'Обработка аутентификации...',
                success: 'Аутентификация успешна!',
                error: 'Ошибка аутентификации. Попробуйте еще раз.',
            },
        },
    },
};
