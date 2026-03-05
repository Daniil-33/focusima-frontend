import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { UiIcon, IconName } from '@/shared/ui';
import { UIButton } from '@/shared/ui/UIButton';
import { UIInput } from '@/shared/ui/UIInput';
import { useAuth } from '../hooks/useAuth';
import { initiateGoogleOAuth } from '../lib/oauth.helpers';

/**
 * Форма регистрации
 */
export function RegisterForm() {
    const { t } = useTranslation();
    const { register, isRegisterLoading, registerError } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!name) {
            newErrors.name = t('auth.validation.nameRequired');
        } else if (name.length < 2) {
            newErrors.name = t('auth.validation.nameTooShort');
        }

        if (!email) {
            newErrors.email = t('auth.validation.emailRequired');
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = t('auth.validation.emailInvalid');
        }

        if (!password) {
            newErrors.password = t('auth.validation.passwordRequired');
        } else if (password.length < 8) {
            newErrors.password = t('auth.validation.passwordTooShort');
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = t('auth.validation.passwordsDontMatch');
        }

        if (!agreeToTerms) {
            newErrors.terms = t('auth.validation.termsRequired');
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            register({ name, email, password });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* API Error */}
            {registerError && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                    <UiIcon icon={IconName.ALERT_CIRCLE} size={20} color="rgb(220, 38, 38)" />
                    <div className="flex-1">
                        <p className="text-sm font-medium text-red-800 dark:text-red-200">
                            {t('auth.error.registerFailed')}
                        </p>
                        <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                            {registerError?.message || t('auth.error.genericError')}
                        </p>
                    </div>
                </div>
            )}

            {/* Name */}
            <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    {t('auth.register.nameLabel')}
                </label>
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                        <UiIcon icon={IconName.USER} size={20} />
                    </div>
                    <UIInput
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('auth.register.namePlaceholder')}
                        error={errors.name}
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Email */}
            <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    {t('auth.register.emailLabel')}
                </label>
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                        <UiIcon icon={IconName.MAIL} size={20} />
                    </div>
                    <UIInput
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('auth.register.emailPlaceholder')}
                        error={errors.email}
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    {t('auth.register.passwordLabel')}
                </label>
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                        <UiIcon icon={IconName.LOCK} size={20} />
                    </div>
                    <UIInput
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={t('auth.register.passwordPlaceholder')}
                        error={errors.password}
                        className="pl-10 pr-10"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                    >
                        {showPassword ? (
                            <UiIcon icon={IconName.EYE_OFF} size={20} />
                        ) : (
                            <UiIcon icon={IconName.EYE} size={20} />
                        )}
                    </button>
                </div>
            </div>

            {/* Confirm Password */}
            <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    {t('auth.register.confirmPasswordLabel')}
                </label>
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                        <UiIcon icon={IconName.LOCK} size={20} />
                    </div>
                    <UIInput
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t('auth.register.confirmPasswordPlaceholder')}
                        error={errors.confirmPassword}
                        className="pl-10 pr-10"
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                    >
                        {showConfirmPassword ? (
                            <UiIcon icon={IconName.EYE_OFF} size={20} />
                        ) : (
                            <UiIcon icon={IconName.EYE} size={20} />
                        )}
                    </button>
                </div>
            </div>

            {/* Terms Agreement */}
            <div>
                <label className="flex items-start gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={agreeToTerms}
                        onChange={(e) => setAgreeToTerms(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-2 focus:ring-neutral-500"
                    />
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                        {t('auth.register.agreeToTerms')}{' '}
                        <Link
                            to="/terms"
                            className="text-neutral-900 dark:text-white hover:underline"
                        >
                            {t('auth.register.termsLink')}
                        </Link>{' '}
                        {t('auth.register.and')}{' '}
                        <Link
                            to="/privacy"
                            className="text-neutral-900 dark:text-white hover:underline"
                        >
                            {t('auth.register.privacyLink')}
                        </Link>
                    </span>
                </label>
                {errors.terms && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.terms}</p>
                )}
            </div>

            {/* Submit Button */}
            <UIButton
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isRegisterLoading}
            >
                {isRegisterLoading ? t('auth.register.loading') : t('auth.register.submitButton')}
            </UIButton>

            {/* Divider */}
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-200 dark:border-neutral-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white dark:bg-neutral-900 text-neutral-500">
                        {t('auth.register.or')}
                    </span>
                </div>
            </div>

            {/* Social Register */}
            <div className="space-y-3">
                <UIButton
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={initiateGoogleOAuth}
                >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                            fill="currentColor"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                            fill="currentColor"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                            fill="currentColor"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                            fill="currentColor"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                    </svg>
                    {t('auth.register.googleButton')}
                </UIButton>

                <UIButton type="button" variant="secondary" className="w-full">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    {t('auth.register.githubButton')}
                </UIButton>
            </div>

            {/* Sign In Link */}
            <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">
                {t('auth.register.haveAccount')}{' '}
                <Link
                    to="/login"
                    className="text-neutral-900 dark:text-white font-medium hover:underline"
                >
                    {t('auth.register.signInLink')}
                </Link>
            </p>
        </form>
    );
}
