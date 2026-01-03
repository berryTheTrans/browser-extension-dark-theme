(function() {
  'use strict';
  
  let darkThemeEnabled = false;

  function applyDarkTheme() {
    document.documentElement.style.filter = 'invert(1) hue-rotate(180deg)';
    
    // Fix images and videos to maintain original colors
    const fixElements = () => {
      document.querySelectorAll('img, video, canvas, iframe, [style*="background-image"]').forEach(el => {
        el.style.filter = 'invert(1) hue-rotate(180deg)';
      });
      
      // Make SVG icons white for visibility
      document.querySelectorAll('svg').forEach(el => {
        el.style.filter = 'brightness(10)';
      });
    };
    
    setTimeout(fixElements, 100);
    
    // Observer for dynamically loaded content
    const observer = new MutationObserver(fixElements);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function removeDarkTheme() {
    document.documentElement.style.filter = '';
    document.querySelectorAll('*').forEach(el => {
      if (el.style.filter) {
        el.style.filter = '';
      }
    });
  }

  // Initialize on page load
  chrome.storage.local.get(['darkThemeEnabled'], function(result) {
    if (result.darkThemeEnabled) {
      darkThemeEnabled = true;
      applyDarkTheme();
    }
  });

  // Listen for toggle messages from popup
  chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    if (message.action === 'toggleDark') {
      darkThemeEnabled = message.enabled;
      if (darkThemeEnabled) {
        applyDarkTheme();
      } else {
        removeDarkTheme();
      }
      sendResponse({success: true});
    }
  });
})();