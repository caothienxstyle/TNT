/* ==========================================
   PORTFOLIO SECURITY
   Basic DevTools Detection & Keyboard Guard
========================================== */

(() => {
    'use strict';

    const CONFIG = {
        threshold: 160,
        checkInterval: 1500,
        enableKeyboardGuard: true,
        enableContextMenuGuard: true,
        enableSizeDetection: true
    };

    let warningShown = false;

    // 1. KEYBOARD PROTECTION
    if (CONFIG.enableKeyboardGuard) {
        document.addEventListener('keydown', (event) => {
            if (!event.key) return;
            const key = event.key.toLowerCase();

            const blocked =
                key === 'f12' ||
                (event.ctrlKey && event.shiftKey &&
                    ['i', 'j', 'c'].includes(key)) ||
                (event.ctrlKey && key === 'u') ||
                (event.metaKey && event.altKey &&
                    ['i', 'j', 'c'].includes(key));

            if (blocked) {
                event.preventDefault();
                event.stopPropagation();
            }
        }, true);
    }

    // 2. CONTEXT MENU PROTECTION
    if (CONFIG.enableContextMenuGuard) {
        document.addEventListener('contextmenu', (event) => {
            event.preventDefault();
        }, true);
    }

    // 3. DEVTOOLS WINDOW SIZE DETECTION
    function detectDevToolsBySize() {
        if (!CONFIG.enableSizeDetection) return false;

        const widthDifference =
            window.outerWidth - window.innerWidth;

        const heightDifference =
            window.outerHeight - window.innerHeight;

        return (
            widthDifference > CONFIG.threshold ||
            heightDifference > CONFIG.threshold
        );
    }

    // 4. CROSS-TAB COMMUNICATION
    // Chỉ chia sẻ tín hiệu giữa các tab của website,
    // không đọc được trạng thái DevTools của tab khác.
    const channel = 'portfolio-security';

    if ('BroadcastChannel' in window) {
        const securityChannel = new BroadcastChannel(channel);

        securityChannel.onmessage = (event) => {
            if (event.data?.type === 'security-warning') {
                console.warn('Security warning received from another tab.');
            }
        };
    }

    // 5. SECURITY RESPONSE
    function securityResponse() {
        if (warningShown) return;

        warningShown = true;

        console.warn(
            'Phát hiện dấu hiệu có thể liên quan đến DevTools.'
        );

        // Không tự động đá người dùng vì có thể nhận diện nhầm.
        // Có thể bổ sung giao diện cảnh báo tại đây.
    }

    // 6. PERIODIC CHECK
    function runSecurityCheck() {
        if (detectDevToolsBySize()) {
            securityResponse();
        }
    }

    setInterval(runSecurityCheck, CONFIG.checkInterval);

    runSecurityCheck();

})();