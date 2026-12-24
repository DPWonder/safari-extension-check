const WAYS = { ios: ['button', 'apps', 'safari'], mac: ['settings', 'preferences'] };
function show(platform, enabled, way) {
    const ways = WAYS[platform];
    const chosen = ways.includes(way) ? way : (platform === 'ios' ? 'apps' : 'settings');
    document.body.className = [`platform-${platform}`, enabled === true ? 'state-on' : 'state-not-on', `way-${chosen}`].join(' ');
}
function openPreferences() {
    webkit.messageHandlers.controller.postMessage("open-preferences");
}
for (const button of document.querySelectorAll("button.open-preferences")) button.addEventListener("click", openPreferences);
