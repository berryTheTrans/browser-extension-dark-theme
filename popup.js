document.addEventListener('DOMContentLoaded', function() {
  const toggleBtn = document.getElementById('toggleBtn');
  
  // Update button text based on current state
  chrome.storage.local.get(['darkThemeEnabled'], function(result) {
    toggleBtn.textContent = result.darkThemeEnabled ? 'Disable Dark Theme' : 'Enable Dark Theme';
  });
  
  toggleBtn.addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      const url = tabs[0].url;
      
      // Check for restricted pages
      if (url.startsWith('chrome://') || url.startsWith('chrome-extension://') || url.startsWith('edge://')) {
        alert('Cannot apply dark theme to browser internal pages');
        return;
      }
      
      chrome.storage.local.get(['darkThemeEnabled'], function(result) {
        const newState = !result.darkThemeEnabled;
        chrome.storage.local.set({darkThemeEnabled: newState});
        
        // Update button text
        toggleBtn.textContent = newState ? 'Disable Dark Theme' : 'Enable Dark Theme';
        
        // Send message to content script
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'toggleDark',
          enabled: newState
        });
      });
    });
  });
});