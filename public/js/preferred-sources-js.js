/**
 * @fileoverview Client-side traditional IIFE integration for Favorites.
 */

(self.PREFERRED_SOURCE = self.PREFERRED_SOURCE || []).push(
  (preferredSource) => {
    // 1. Manually initialize runtime with dark theme styling and source label
    preferredSource.init({theme: 'dark', label: 'source'});

    // 2. Attach onclick listener to custom manual action button
    const manualBtn = document.querySelector('#custom-trigger-btn');
    if (manualBtn) {
      manualBtn.onclick = () => {
        preferredSource.addPreferredSource();
      };
    }
  }
);
