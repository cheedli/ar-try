import { useEffect, useState, useRef } from 'react';
import { detectDevice, getARUrl } from '../utils/deviceDetection';
import ThreeDPreview from './ThreeDPreview';
import './ARPage.css';

export default function ARPage() {
    const [deviceInfo] = useState(() => detectDevice());
    const [showPreview, setShowPreview] = useState(!deviceInfo.supportsAR);
    const [autoLaunchAttempted, setAutoLaunchAttempted] = useState(false);
    const arLinkRef = useRef<HTMLAnchorElement>(null);

    // Get the base URL for the site
    const baseUrl = window.location.origin;

    useEffect(() => {
        // Auto-launch AR on mobile if supported (only once)
        if (deviceInfo.supportsAR && !autoLaunchAttempted) {
            setAutoLaunchAttempted(true);

            // Small delay to ensure page is loaded
            setTimeout(() => {
                if (deviceInfo.isIOS && arLinkRef.current) {
                    // For iOS, programmatically click the AR link
                    arLinkRef.current.click();
                } else if (deviceInfo.isAndroid) {
                    // For Android, open the intent URL
                    const arUrl = getARUrl(deviceInfo, baseUrl);
                    window.location.href = arUrl;
                }
            }, 500);
        }
    }, [deviceInfo, autoLaunchAttempted, baseUrl]);

    const handleViewAR = () => {
        if (deviceInfo.isIOS && arLinkRef.current) {
            arLinkRef.current.click();
        } else if (deviceInfo.isAndroid) {
            const arUrl = getARUrl(deviceInfo, baseUrl);
            window.location.href = arUrl;
        }
    };

    const handleView3D = () => {
        setShowPreview(true);
    };

    return (
        <div className="ar-page">
            <div className="ar-container">
                <div className="ar-header">
                    <h1 className="ar-title">Experience AR</h1>
                    <p className="ar-subtitle">
                        {deviceInfo.supportsAR
                            ? deviceInfo.isIOS
                                ? 'View this model in AR using AR Quick Look'
                                : 'View this model in AR using Scene Viewer'
                            : 'View the 3D model in your browser'}
                    </p>
                </div>

                {deviceInfo.supportsAR && !showPreview && (
                    <div className="ar-instructions">
                        <div className="instruction-card">
                            <div className="instruction-icon">📱</div>
                            <p>
                                {deviceInfo.isIOS
                                    ? 'Tap "View in AR" to launch AR Quick Look'
                                    : 'Tap "View in AR" to launch Scene Viewer'}
                            </p>
                        </div>
                        <div className="instruction-card">
                            <div className="instruction-icon">🔍</div>
                            <p>Point your camera at a flat surface to place the model</p>
                        </div>
                        <div className="instruction-card">
                            <div className="instruction-icon">✨</div>
                            <p>Move around to view the model from different angles</p>
                        </div>
                    </div>
                )}

                <div className="ar-buttons">
                    {deviceInfo.supportsAR && (
                        <>
                            {deviceInfo.isIOS ? (
                                <a
                                    ref={arLinkRef}
                                    href={`${baseUrl}/models/model.usdz`}
                                    rel="ar"
                                    className="ar-button primary"
                                >
                                    <span className="button-icon">🚀</span>
                                    View in AR
                                </a>
                            ) : (
                                <button onClick={handleViewAR} className="ar-button primary">
                                    <span className="button-icon">🚀</span>
                                    View in AR
                                </button>
                            )}
                        </>
                    )}

                    <button onClick={handleView3D} className="ar-button secondary">
                        <span className="button-icon">🎨</span>
                        View 3D Preview
                    </button>
                </div>

                {showPreview && (
                    <div className="preview-container">
                        <ThreeDPreview modelUrl={`${baseUrl}/models/model.obj`} modelFormat="obj" />
                    </div>
                )}

                {!deviceInfo.supportsAR && (
                    <div className="info-banner">
                        <p>
                            ℹ️ AR is not supported on this device. Scan the QR code with your mobile device to experience AR!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
