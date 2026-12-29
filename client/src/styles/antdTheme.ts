import type { ThemeConfig } from 'antd';
import { colors, radius } from './theme';

/** Ant Design theme shared by the public site and the dashboards: black primary actions, brand accents. */
export const antdTheme: ThemeConfig = {
    token: {
        colorPrimary: colors.text,
        colorLink: colors.primaryText,
        colorLinkHover: colors.primaryTextHover,
        borderRadius: radius.md,
        colorBorder: colors.border,
        colorBorderSecondary: colors.borderSubtle,
        colorBgLayout: colors.bg,
    },
    components: {
        Button: { primaryShadow: 'none', fontWeight: 600 },
        Table: { headerBg: colors.tableHeaderBg, headerColor: colors.textMuted, rowHoverBg: colors.primarySofter },
        Card: { borderRadiusLG: radius.lg },
        Tag: { borderRadiusSM: 999 },
    },
};
