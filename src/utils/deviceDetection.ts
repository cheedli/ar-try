export interface DeviceInfo {
    isIOS: boolean;
    isAndroid: boolean;
    isMobile: boolean;
    supportsAR: boolean;
    browser: string;
}

export function detectDevice(): DeviceInfo {
    const userAgent = navigator.userAgent.toLowerCase();

    const isIOS = /iphone|ipad|ipod/.test(userAgent);
    const isAndroid = /android/.test(userAgent);
    const isMobile = isIOS || isAndroid;

    // iOS Safari supports AR Quick Look
    const iosSupportsAR = isIOS && /safari/.test(userAgent);

    // Android Chrome supports Scene Viewer
    const androidSupportsAR = isAndroid && /chrome/.test(userAgent);

    const supportsAR = iosSupportsAR || androidSupportsAR;

    let browser = 'unknown';
    if (/safari/.test(userAgent) && !/ chrome/.test(userAgent)) {
        browser = 'safari';
    } else if (/chrome/.test(userAgent)) {
        browser = 'chrome';
    } else if (/firefox/.test(userAgent)) {
        browser = 'firefox';
    }

    return {
        isIOS,
        isAndroid,
        isMobile,
        supportsAR,
        browser
    };
}

export function getARUrl(deviceInfo: DeviceInfo, baseUrl: string): string {
    if (deviceInfo.isIOS) {
        // iOS AR Quick Look uses USDZ
        return `${baseUrl}/models/model.usdz`;
    } else if (deviceInfo.isAndroid) {
        // Android Scene Viewer uses GLB with intent URL
        const glbUrl = encodeURIComponent(`${baseUrl}/models/model.glb`);
        const title = encodeURIComponent('AR Model');
        return `intent://arvr.google.com/scene-viewer/1.0?file=${glbUrl}&mode=ar_preferred&title=${title}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=https://developers.google.com/ar;end;`;
    }
    return '';
}
