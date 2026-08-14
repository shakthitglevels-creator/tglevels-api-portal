/* Main Application Controller - Unblocked Vertical Scrolling & Access Management Support */

document.addEventListener('DOMContentLoaded', () => {
  let activeModuleId = "access-management";
  let activePinId = null;
  let isAddPinMode = false;
  let isMovePinMode = false;

  // DOM Elements
  const sidebarEl = document.getElementById('sidebar-module-list');
  const totalApisBadge = document.getElementById('total-apis-badge');
  const breadcrumbsEl = document.getElementById('breadcrumbs');
  const screenTitleEl = document.getElementById('screen-title');
  const screenDescEl = document.getElementById('screen-desc');
  const canvasWrapper = document.querySelector('.canvas-wrapper');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const globalSearchInput = document.getElementById('global-search-input');
  
  // Toolbar Buttons
  const btnAddPin = document.getElementById('btn-add-pin');
  const btnMovePins = document.getElementById('btn-move-pins');
  const btnEditPins = document.getElementById('btn-edit-pins');
  const btnAddScreenshot = document.getElementById('btn-add-screenshot');
  const fileInputScreenshot = document.getElementById('file-input-screenshot');

  // Search Modal Elements
  const searchModalBackdrop = document.getElementById('search-modal-backdrop');
  const modalSearchInput = document.getElementById('modal-search-input');
  const modalSearchResults = document.getElementById('modal-search-results');

  // Pin Editor Modal Elements
  const pinEditorBackdrop = document.getElementById('pin-editor-backdrop');
  const pinEditorForm = document.getElementById('pin-editor-form');
  const btnCancelPinEditor = document.getElementById('btn-cancel-pin-editor');
  let currentEditingPin = null;

  // Initialize App
  function init() {
    renderSidebar();
    calculateTotalApis();
    loadModule(activeModuleId);
    setupEventListeners();
  }

  // Calculate Total Endpoints Counter
  function calculateTotalApis() {
    let total = 0;
    window.MODULE_CONTRACTS.forEach(m => {
      const pins = window.PinManager.getModulePins(m.id);
      total += pins.length;
    });
    totalApisBadge.textContent = `${total} endpoints`;
  }

  // Render Sidebar Module List
  function renderSidebar() {
    sidebarEl.innerHTML = window.MODULE_CONTRACTS.map(m => {
      const pins = window.PinManager.getModulePins(m.id);
      return `
        <div class="module-item ${m.id === activeModuleId ? 'active' : ''}" data-id="${m.id}">
          <div class="module-title-wrapper">
            <i data-lucide="${m.iconName || 'file-text'}"></i>
            <span>${m.name}</span>
          </div>
          <span class="module-badge">${pins.length}</span>
        </div>
      `;
    }).join('');
    if (window.lucide) lucide.createIcons();

    sidebarEl.querySelectorAll('.module-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.dataset.id;
        loadModule(id);
      });
    });
  }

  // Load Selected Module Screen
  function loadModule(moduleId) {
    activeModuleId = moduleId;
    activePinId = null;
    const mod = window.MODULE_CONTRACTS.find(m => m.id === moduleId);
    if (!mod) return;

    renderSidebar();

    // Update Headers
    breadcrumbsEl.textContent = mod.breadcrumbs.join(' / ');
    screenTitleEl.innerHTML = `<i data-lucide="${mod.iconName || 'file-text'}"></i> ${mod.screenTitle}`;
    screenDescEl.textContent = mod.description;
    if (window.lucide) lucide.createIcons();

    // Render Canvas Content
    renderCanvas(mod);
    
    // Close Drawer
    window.UIRenderers.renderApiDrawer(drawerOverlay, null);
  }

  // Render Canvas with Page-Specific Stacked Screenshots
  function renderCanvas(mod) {
    const pins = window.PinManager.getModulePins(mod.id);
    
    window.UIRenderers.renderPageCanvas(
      canvasWrapper,
      mod,
      pins,
      activePinId,
      handleDeleteScreenshot,
      handlePinClick
    );
  }

  // Delete Screenshot Handler
  function handleDeleteScreenshot(moduleId, screenshotId) {
    window.PinManager.deletePageScreenshot(moduleId, screenshotId);
    const mod = window.MODULE_CONTRACTS.find(m => m.id === moduleId);
    renderCanvas(mod);
  }

  // Handle Pin Click -> Open Drawer
  function handlePinClick(pin) {
    activePinId = pin.id;
    const pins = window.PinManager.getModulePins(activeModuleId);
    window.UIRenderers.renderPinsOverlay(canvasWrapper, activeModuleId, pins, activePinId, handlePinClick);
    window.UIRenderers.renderApiDrawer(drawerOverlay, pin);
  }

  // Setup Toolbar & Interaction Event Listeners
  function setupEventListeners() {
    // Add Pin Toggle
    btnAddPin.addEventListener('click', () => {
      isAddPinMode = !isAddPinMode;
      isMovePinMode = false;
      btnAddPin.classList.toggle('active', isAddPinMode);
      btnMovePins.classList.remove('active');
      canvasWrapper.style.cursor = isAddPinMode ? 'crosshair' : 'default';
    });

    // Move Pins Toggle
    btnMovePins.addEventListener('click', () => {
      isMovePinMode = !isMovePinMode;
      isAddPinMode = false;
      btnMovePins.classList.toggle('active', isMovePinMode);
      btnAddPin.classList.remove('active');
    });

    // Canvas click in Add Pin Mode
    canvasWrapper.addEventListener('click', (e) => {
      if (!isAddPinMode) return;
      
      const card = e.target.closest('.screenshot-stack-card');
      if (!card) return;

      const imgContainer = card.querySelector('.screenshot-image-container') || card;
      const rect = imgContainer.getBoundingClientRect();
      const clickX = ((e.clientX - rect.left) / rect.width) * 100;
      const clickY = ((e.clientY - rect.top) / rect.height) * 100;

      const targetScreen = card.dataset.screenId || 'table';
      openPinEditorForNewPin(Math.round(clickX), Math.round(clickY), targetScreen);

      isAddPinMode = false;
      btnAddPin.classList.remove('active');
      canvasWrapper.style.cursor = 'default';
    });

    // Edit Pins Button
    btnEditPins.addEventListener('click', () => {
      const pins = window.PinManager.getModulePins(activeModuleId);
      if (pins.length === 0) {
        alert("No pins to edit on this screen.");
        return;
      }
      const selPin = pins.find(p => p.id === activePinId) || pins[0];
      openPinEditorForExistingPin(selPin);
    });

    // Upload Screenshot (`+ Add screenshot`) -> Appends BELOW existing screens
    btnAddScreenshot.addEventListener('click', () => {
      fileInputScreenshot.click();
    });

    fileInputScreenshot.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          window.PinManager.addPageScreenshot(activeModuleId, event.target.result, file.name);
          const mod = window.MODULE_CONTRACTS.find(m => m.id === activeModuleId);
          renderCanvas(mod);
          fileInputScreenshot.value = '';

          // Auto-scroll down to show newly added screenshot
          setTimeout(() => {
            canvasWrapper.scrollTo({ top: canvasWrapper.scrollHeight, behavior: 'smooth' });
          }, 150);
        };
        reader.readAsDataURL(file);
      }
    });

    // Global Search Bar Trigger
    globalSearchInput.addEventListener('click', openSearchModal);
    document.addEventListener('keydown', (e) => {
      if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        openSearchModal();
      }
      if (e.key === 'Escape') {
        closeSearchModal();
        closePinEditorModal();
      }
    });

    searchModalBackdrop.addEventListener('click', (e) => {
      if (e.target === searchModalBackdrop) closeSearchModal();
    });

    modalSearchInput.addEventListener('input', (e) => {
      const query = e.target.value;
      const results = window.SearchEngine.searchAll(query);
      renderSearchResults(results);
    });

    btnCancelPinEditor.addEventListener('click', closePinEditorModal);
    pinEditorForm.addEventListener('submit', handlePinEditorSave);
  }

  function openSearchModal() {
    searchModalBackdrop.classList.add('open');
    modalSearchInput.value = '';
    modalSearchInput.focus();
    renderSearchResults(window.SearchEngine.searchAll('users'));
  }

  function closeSearchModal() {
    searchModalBackdrop.classList.remove('open');
  }

  function renderSearchResults(results) {
    if (results.length === 0) {
      modalSearchResults.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--text-muted);">No matching endpoints or modules found.</div>`;
      return;
    }

    modalSearchResults.innerHTML = results.map(r => `
      <div class="search-result-item" data-module-id="${r.moduleId}" data-pin-id="${r.pin ? r.pin.id : ''}">
        <div>
          <div class="search-result-title">${r.title}</div>
          <div class="search-result-sub">${r.subtitle}</div>
        </div>
        <i data-lucide="chevron-right" style="color: var(--text-muted);"></i>
      </div>
    `).join('');

    if (window.lucide) lucide.createIcons();

    modalSearchResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const modId = item.dataset.moduleId;
        const pId = item.dataset.pinId;
        closeSearchModal();
        loadModule(modId);
        if (pId) {
          const pins = window.PinManager.getModulePins(modId);
          const foundPin = pins.find(p => p.id === pId);
          if (foundPin) handlePinClick(foundPin);
        }
      });
    });
  }

  function openPinEditorForNewPin(x, y, targetScreen) {
    currentEditingPin = null;
    document.getElementById('pin-editor-title-text').textContent = "Add New API Pin";
    document.getElementById('form-pin-title').value = "";
    document.getElementById('form-pin-endpoint').value = "/api/v1/admin/";
    document.getElementById('form-pin-method').value = "GET";
    document.getElementById('form-pin-permission').value = "admin.user.view";
    document.getElementById('form-pin-status').value = "API AVAILABLE";
    document.getElementById('form-pin-desc').value = "";
    document.getElementById('form-pin-response').value = JSON.stringify({ status: true, data: {} }, null, 2);

    pinEditorForm.dataset.x = x;
    pinEditorForm.dataset.y = y;
    pinEditorForm.dataset.targetScreen = targetScreen || 'table';
    pinEditorBackdrop.style.display = 'flex';
  }

  function openPinEditorForExistingPin(pin) {
    currentEditingPin = pin;
    document.getElementById('pin-editor-title-text').textContent = `Edit Pin #${pin.pinNumber}`;
    document.getElementById('form-pin-title').value = pin.title;
    document.getElementById('form-pin-endpoint').value = pin.endpoint;
    document.getElementById('form-pin-method').value = pin.method;
    document.getElementById('form-pin-permission').value = pin.permission || '';
    document.getElementById('form-pin-status').value = pin.implementationStatus;
    document.getElementById('form-pin-desc').value = pin.description;
    
    const defaultResp = pin.responses && pin.responses[0] ? pin.responses[0].jsonBody : {};
    document.getElementById('form-pin-response').value = JSON.stringify(defaultResp, null, 2);

    pinEditorBackdrop.style.display = 'flex';
  }

  function closePinEditorModal() {
    pinEditorBackdrop.style.display = 'none';
  }

  function handlePinEditorSave(e) {
    e.preventDefault();
    const pins = window.PinManager.getModulePins(activeModuleId);
    
    let parsedResponse = {};
    try {
      parsedResponse = JSON.parse(document.getElementById('form-pin-response').value);
    } catch (err) {
      alert("Invalid JSON format in Response Body field!");
      return;
    }

    if (currentEditingPin) {
      currentEditingPin.title = document.getElementById('form-pin-title').value;
      currentEditingPin.endpoint = document.getElementById('form-pin-endpoint').value;
      currentEditingPin.method = document.getElementById('form-pin-method').value;
      currentEditingPin.permission = document.getElementById('form-pin-permission').value;
      currentEditingPin.implementationStatus = document.getElementById('form-pin-status').value;
      currentEditingPin.description = document.getElementById('form-pin-desc').value;
      if (currentEditingPin.responses && currentEditingPin.responses[0]) {
        currentEditingPin.responses[0].jsonBody = parsedResponse;
      }
      window.PinManager.updatePin(activeModuleId, currentEditingPin);
    } else {
      const newPin = {
        id: `pin-custom-${Date.now()}`,
        pinNumber: pins.length + 1,
        targetScreen: pinEditorForm.dataset.targetScreen || 'table',
        xPercent: parseInt(pinEditorForm.dataset.x),
        yPercent: parseInt(pinEditorForm.dataset.y),
        title: document.getElementById('form-pin-title').value,
        endpoint: document.getElementById('form-pin-endpoint').value,
        method: document.getElementById('form-pin-method').value,
        permission: document.getElementById('form-pin-permission').value,
        implementationStatus: document.getElementById('form-pin-status').value,
        description: document.getElementById('form-pin-desc').value,
        responses: [
          { statusCode: 200, label: "200 - Success Response", isDefault: true, jsonBody: parsedResponse }
        ],
        businessNotes: ["User defined custom API pin."],
        implementationNotes: { remainingWork: "In development", dependencies: "None", risks: "None", backendStatus: "DRAFT" }
      };
      window.PinManager.addPin(activeModuleId, newPin);
    }

    closePinEditorModal();
    calculateTotalApis();
    const mod = window.MODULE_CONTRACTS.find(m => m.id === activeModuleId);
    renderCanvas(mod);
  }

  // Start app
  init();
});
