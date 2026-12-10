import {Download, Share, WifiOff} from 'lucide-react';
import React, {useState} from 'react';
import {useOnlineStatus, usePWAInstall} from './usePWAInstall';

interface PWAInstallButtonProps {
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`w-full min-h-[44px] px-3 py-2 rounded-xl bg-gradient-to-b from-cyan-400 to-cyan-600 text-[#07202B] font-black text-xs sm:text-sm border border-cyan-200 shadow-md hover:brightness-110 active:scale-95 transition flex items-center justify-center gap-1.5 ${className}`}>
        <Download size={16} className="shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#2A201A] text-cyan-200 font-bold text-xs sm:text-sm border border-cyan-400/55 hover:bg-[#382A22] active:scale-95 transition flex items-center justify-center gap-1.5 ${className}`}>
          <Share size={15} className="shrink-0 text-cyan-300" />
          <span>Install on iOS</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install Suncrest Stride on iOS"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
            <div className="w-full max-w-sm rounded-2xl bg-[#231A15] border-2 border-[#D9935B] p-5 shadow-2xl text-[#FFF8EB] flex flex-col items-center text-center gap-3">
              <img
                src="/logo-emblem.png"
                alt="Suncrest Stride logo"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full border-2 border-amber-300 shadow-md object-cover"
              />
              <h3 className="text-lg font-black text-amber-300">
                Install on iPhone / iPad
              </h3>
              <p className="text-xs sm:text-sm text-[#E8D5BA] leading-relaxed">
                1. Tap the <strong className="text-cyan-300">Share</strong>{' '}
                button in the Safari toolbar.
                <br />
                2. Scroll down and tap{' '}
                <strong className="text-amber-300">Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-1 w-full min-h-[44px] rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 text-[#1F1814] font-black text-sm border border-amber-100 hover:brightness-110 active:scale-95 transition">
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="pointer-events-none fixed bottom-3 left-3 z-[65] flex items-center gap-1.5 rounded-full bg-[#1F1814]/90 border border-amber-400/70 px-3 py-1.5 text-xs font-bold text-amber-200 shadow-lg backdrop-blur-xs">
      <WifiOff size={13} className="text-amber-300 shrink-0" />
      <span>Offline Mode — Cached game active</span>
    </div>
  );
};
