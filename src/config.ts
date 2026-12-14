/**
 * Runtime configuration for the app details page.
 *
 * Swap `downloadUrl` for the real APK / AAB / hosted file URL.
 * While `demoMode` is true the install flow is simulated and no network
 * request is made — the progress UI, installed state and toasts are all real.
 * Set `demoMode: false` to hand the download off to the browser once the
 * simulated transfer finishes.
 */
export const APP_CONFIG = {
  downloadUrl: 'https://downloads.spryzo.app/android/spryzo-4.2.0.apk',
  downloadFileName: 'spryzo-4.2.0.apk',
  /** Hero download — customer app APK hosted on GitHub. */
  customerDownloadUrl:
    'https://github.com/IbrahimOPEE/spryzoweb/raw/refs/heads/main/public/downloads/spryzo-customer.apk?download=',
  /** Navbar download — rider app APK hosted on GitHub. */
  riderDownloadUrl:
    'https://github.com/IbrahimOPEE/spryzoweb/raw/refs/heads/main/public/downloads/spryzo-rider.apk?download=',
  demoMode: true,
  /** Simulated transfer length in ms. */
  downloadDuration: 3400,
  storageKey: 'spryzo.installed',
  wishlistKey: 'spryzo.wishlisted',
} as const
