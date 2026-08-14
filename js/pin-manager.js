/* Pin Engine & Page-Specific Screenshots Manager - V12 Clean Reset */

(function() {
  const STORAGE_PINS_KEY = "tg_levels_portal_pins_v12";
  const STORAGE_SCREENSHOTS_KEY = "tg_levels_portal_screenshots_v12";
  
  function getStoredData(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : {};
    } catch(e) {
      console.error("Error reading LocalStorage", e);
      return {};
    }
  }

  function setStoredData(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch(e) {
      console.error("Error writing LocalStorage", e);
    }
  }

  window.PinManager = {
    getModulePins(moduleId) {
      const customStore = getStoredData(STORAGE_PINS_KEY);
      const mod = window.MODULE_CONTRACTS.find(m => m.id === moduleId);
      const defaultPins = mod ? (mod.defaultPins || []) : [];

      if (!customStore[moduleId] || customStore[moduleId].length < defaultPins.length) {
        return defaultPins;
      }

      const storedPins = customStore[moduleId];
      const mergedPins = [...storedPins];
      
      defaultPins.forEach(defPin => {
        const exists = mergedPins.some(p => p.id === defPin.id || p.endpoint === defPin.endpoint);
        if (!exists) {
          mergedPins.push(defPin);
        }
      });

      mergedPins.sort((a, b) => (a.pinNumber || 0) - (b.pinNumber || 0));
      return mergedPins;
    },

    saveModulePins(moduleId, pins) {
      const customStore = getStoredData(STORAGE_PINS_KEY);
      customStore[moduleId] = pins;
      setStoredData(STORAGE_PINS_KEY, customStore);
    },

    addPin(moduleId, newPin) {
      const pins = this.getModulePins(moduleId);
      pins.push(newPin);
      this.saveModulePins(moduleId, pins);
    },

    updatePin(moduleId, updatedPin) {
      const pins = this.getModulePins(moduleId);
      const idx = pins.findIndex(p => p.id === updatedPin.id);
      if (idx !== -1) {
        pins[idx] = updatedPin;
        this.saveModulePins(moduleId, pins);
      }
    },

    deletePin(moduleId, pinId) {
      let pins = this.getModulePins(moduleId);
      pins = pins.filter(p => p.id !== pinId);
      this.saveModulePins(moduleId, pins);
    },

    // Page-Specific Screenshots
    getPageScreenshots(moduleId) {
      const store = getStoredData(STORAGE_SCREENSHOTS_KEY);
      return store[moduleId] || [];
    },

    addPageScreenshot(moduleId, dataUrl, filename) {
      const store = getStoredData(STORAGE_SCREENSHOTS_KEY);
      if (!store[moduleId]) {
        store[moduleId] = [];
      }
      const newScreenshot = {
        id: `ss-${Date.now()}`,
        name: filename || `Screenshot #${store[moduleId].length + 1}`,
        url: dataUrl,
        uploadedAt: new Date().toISOString()
      };
      store[moduleId].push(newScreenshot);
      setStoredData(STORAGE_SCREENSHOTS_KEY, store);
      return newScreenshot;
    },

    deletePageScreenshot(moduleId, screenshotId) {
      const store = getStoredData(STORAGE_SCREENSHOTS_KEY);
      if (store[moduleId]) {
        store[moduleId] = store[moduleId].filter(s => s.id !== screenshotId);
        setStoredData(STORAGE_SCREENSHOTS_KEY, store);
      }
    },

    resetAllToDefault() {
      localStorage.removeItem(STORAGE_PINS_KEY);
    }
  };
})();
