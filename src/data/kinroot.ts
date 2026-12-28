// Kinroot's address and support email, in one place for all of its pages here.
export const KINROOT_APP_URL = 'https://kinroot.expo.app/';

/**
 * REPLACE with Kinroot's own address once it exists: set PUBLIC_KINROOT_SUPPORT_EMAIL in
 * Cloudflare > Workers Builds > Build variables, or change the address below. Use the same
 * one as EXPO_PUBLIC_SUPPORT_EMAIL in the Kinroot app.
 */
export const KINROOT_EMAIL: string = import.meta.env.PUBLIC_KINROOT_SUPPORT_EMAIL?.trim() || 'hello@gurkstudio.com.au';
