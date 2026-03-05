import {
    OctagonMinusIcon,
    GlobeIcon,
    HeartIcon,
    ShieldAlertIcon,
    PlayIcon,
    MessageCircleIcon,
    Gamepad2Icon,
    LucideIcon,
    AlertTriangleIcon,
    XIcon,
    PlusIcon,
    ShieldOffIcon,
    LockIcon,
    UnlockIcon,
    InfoIcon,
    PencilIcon,
    Trash2Icon,
    ShieldIcon,
    SettingsIcon,
    Settings2Icon,
    ChartBarIcon,
    MenuIcon,
    SunIcon,
    MoonIcon,
    PanelTopIcon as TabsIcon,
    MailIcon,
    EyeIcon,
    EyeOffIcon,
    AlertCircleIcon,
    UserIcon,
    TargetIcon,
    ExternalLinkIcon,
} from 'lucide-react';

export enum IconName {
    GLOBE = 'globe',
    HEART = 'heart',
    SHIELD_ALERT = 'shield-alert',
    PLAY = 'play',
    MESSAGE_CIRCLE = 'message-circle',
    GAMEPAD = 'gamepad',
    OCTAGON_MINUS = 'octagon-minus',
    ALERT_TRIANGLE = 'alert-triangle',
    X = 'x',
    PLUS = 'plus',
    SHIELD_OFF = 'shield-off',
    LOCK = 'lock',
    UNLOCK = 'unlock',
    INFO = 'info',
    PENCIL = 'pencil',
    TRASH = 'trash',
    SHIELD = 'shield',
    SETTINGS = 'settings',
    SETTINGS_2 = 'settings-2',
    CHART_BAR = 'chart-bar',
    MENU = 'menu',
    SUN = 'sun',
    MOON = 'moon',
    TABS = 'tabs',
    MAIL = 'mail',
    EYE = 'eye',
    EYE_OFF = 'eye-off',
    ALERT_CIRCLE = 'alert-circle',
    USER = 'user',
    FOCUS = 'focus',
    EXTERNAL_LINK = 'external-link',
}

const iconMap: Record<IconName, LucideIcon> = {
    [IconName.OCTAGON_MINUS]: OctagonMinusIcon,
    [IconName.GLOBE]: GlobeIcon,
    [IconName.HEART]: HeartIcon,
    [IconName.SHIELD_ALERT]: ShieldAlertIcon,
    [IconName.PLAY]: PlayIcon,
    [IconName.MESSAGE_CIRCLE]: MessageCircleIcon,
    [IconName.GAMEPAD]: Gamepad2Icon,
    [IconName.ALERT_TRIANGLE]: AlertTriangleIcon,
    [IconName.X]: XIcon,
    [IconName.PLUS]: PlusIcon,
    [IconName.SHIELD_OFF]: ShieldOffIcon,
    [IconName.LOCK]: LockIcon,
    [IconName.UNLOCK]: UnlockIcon,
    [IconName.INFO]: InfoIcon,
    [IconName.PENCIL]: PencilIcon,
    [IconName.TRASH]: Trash2Icon,
    [IconName.SHIELD]: ShieldIcon,
    [IconName.SETTINGS]: SettingsIcon,
    [IconName.SETTINGS_2]: Settings2Icon,
    [IconName.CHART_BAR]: ChartBarIcon,
    [IconName.MENU]: MenuIcon,
    [IconName.SUN]: SunIcon,
    [IconName.MOON]: MoonIcon,
    [IconName.TABS]: TabsIcon,
    [IconName.MAIL]: MailIcon,
    [IconName.EYE]: EyeIcon,
    [IconName.EYE_OFF]: EyeOffIcon,
    [IconName.ALERT_CIRCLE]: AlertCircleIcon,
    [IconName.USER]: UserIcon,
    [IconName.FOCUS]: TargetIcon,
    [IconName.EXTERNAL_LINK]: ExternalLinkIcon,
};

export interface UiIconProps {
    icon: IconName;
    size?: number;
    color?: string;
    className?: string;
}

export function UiIcon({ icon: Icon, size = 24, color = 'currentColor', className }: UiIconProps) {
    const IconComponent: LucideIcon = iconMap[Icon] || OctagonMinusIcon;

    return <IconComponent size={size} color={color} className={className} />;
}

export { UiIcon as UIIcon };
