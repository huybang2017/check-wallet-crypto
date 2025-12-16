// Background service worker for Chrome Extension
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'checkWallet') {
    // Open popup or new tab with wallet checker
    chrome.tabs.create({
      url: `http://localhost:3000?address=${encodeURIComponent(request.address)}`
    });
    sendResponse({ success: true });
  }
  return true;
});

