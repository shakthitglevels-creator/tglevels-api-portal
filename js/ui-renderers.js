/* UI Components & Right Drawer Inspector Renderer - Full Figma Mockup Screens for ALL Active Modules */

(function() {
  function highlightJson(jsonObj) {
    if (jsonObj === null || jsonObj === undefined) return '<span class="token-null">null</span>';
    const jsonStr = typeof jsonObj === 'string' ? jsonObj : JSON.stringify(jsonObj, null, 2);
    
    return jsonStr.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
      let cls = 'token-number';
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'token-key';
        } else {
          cls = 'token-string';
        }
      } else if (/true|false/.test(match)) {
        cls = 'token-boolean';
      } else if (/null/.test(match)) {
        cls = 'token-null';
      }
      return `<span class="${cls}">${match}</span>`;
    });
  }

  window.UIRenderers = {
    renderPageCanvas(wrapperEl, module, pins, activePinId, onDeleteScreenshot, onPinClick) {
      wrapperEl.innerHTML = '';

      const uploadedScreenshots = window.PinManager.getPageScreenshots(module.id);

      if (module.id === 'user-management') {
        const card1 = document.createElement('div');
        card1.className = 'screenshot-stack-card';
        card1.dataset.screenId = 'table';
        this.renderFigmaUserManagementScreen(card1);
        wrapperEl.appendChild(card1);

        const card2 = document.createElement('div');
        card2.className = 'screenshot-stack-card';
        card2.dataset.screenId = 'details';
        card2.style.marginTop = '24px';
        this.renderFigmaUserDetailsScreen(card2);
        wrapperEl.appendChild(card2);
      } else if (module.id === 'access-management') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaAccessScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'community-mgmt') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaCommunityScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'research-analyst-mgmt') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaRaScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'payments') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaPaymentsScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'reports-exports') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaReportsScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'feedback-support') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaFeedbackScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'content-management') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaContentScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'admin-roles') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaRolesScreen(card);
        wrapperEl.appendChild(card);
      } else if (module.id === 'dashboard') {
        const card = document.createElement('div');
        card.className = 'screenshot-stack-card';
        card.dataset.screenId = 'table';
        this.renderFigmaUserManagementScreen(card);
        wrapperEl.appendChild(card);
      }

      if (uploadedScreenshots && uploadedScreenshots.length > 0) {
        uploadedScreenshots.forEach((ss, index) => {
          const card = document.createElement('div');
          card.className = 'screenshot-stack-card';
          card.dataset.screenshotId = ss.id;
          card.style.marginTop = '24px';

          card.innerHTML = `
            <div class="screenshot-stack-header">
              <div class="screenshot-title-info">
                <span class="screenshot-index-tag">UPLOADED SCREENSHOT #${index + 1}</span>
                <span>${ss.name || 'Custom Screen'}</span>
              </div>
              <button class="btn-delete-screenshot" data-ss-id="${ss.id}"><i data-lucide="trash-2"></i> Delete Screenshot</button>
            </div>
            <div class="screenshot-image-container" id="container-${ss.id}">
              <img src="${ss.url}" alt="${ss.name}" />
            </div>
          `;

          wrapperEl.appendChild(card);

          card.querySelector('.btn-delete-screenshot').addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm(`Delete screenshot "${ss.name}"?`)) {
              onDeleteScreenshot(module.id, ss.id);
            }
          });
        });
      }

      this.renderPinsOverlay(wrapperEl, module.id, pins, activePinId, onPinClick);

      if (window.lucide) lucide.createIcons();
    },

    renderPinsOverlay(wrapperEl, moduleId, pins, activePinId, onPinClick) {
      wrapperEl.querySelectorAll('.pin-marker').forEach(el => el.remove());

      pins.forEach(pin => {
        let targetContainer = null;

        if (moduleId === 'user-management') {
          if (pin.targetScreen === 'details' || pin.pinNumber >= 7) {
            targetContainer = wrapperEl.querySelector('[data-screen-id="details"] .screenshot-image-container');
          } else {
            targetContainer = wrapperEl.querySelector('[data-screen-id="table"] .screenshot-image-container');
          }
        } else {
          targetContainer = wrapperEl.querySelector('.screenshot-stack-card .screenshot-image-container') || wrapperEl.querySelector('.screenshot-stack-card');
        }

        if (!targetContainer) return;

        const pinEl = document.createElement('div');
        pinEl.className = `pin-marker ${pin.id === activePinId ? 'active' : ''}`;
        pinEl.style.left = `${pin.xPercent}%`;
        pinEl.style.top = `${pin.yPercent}%`;
        pinEl.dataset.pinId = pin.id;

        pinEl.innerHTML = `
          ${pin.pinNumber}
          <div class="pin-tooltip">
            <strong>#${pin.pinNumber} ${pin.method} ${pin.endpoint}</strong><br/>
            ${pin.title}
          </div>
        `;

        pinEl.addEventListener('click', (e) => {
          e.stopPropagation();
          onPinClick(pin);
        });

        targetContainer.appendChild(pinEl);
      });
    },

    // 1. User Management Screen (user-management-list)
    renderFigmaUserManagementScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#10B981; color:white;">FIGMA DESIGN SCREEN</span>
            <span>user-management-list</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item active"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>User Management</h2>
                  <p>Manage user accounts, access, status, and subscriptions.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Users</button>
                  <button class="figma-btn-action" style="padding: 6px 10px; font-size: 12px;"><i data-lucide="rotate-cw"></i></button>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Total Users</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">8,542</div>
                  <div style="font-size: 11px; color: #10B981; margin-top: 2px; font-weight: 600;">+12.3% vs last month</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Active Accounts</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">6,231</div>
                  <div style="font-size: 11px; color: #10B981; margin-top: 2px; font-weight: 600;">+0.7% vs yesterday</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Paid Access</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">2,847</div>
                  <div style="font-size: 11px; color: #10B981; margin-top: 2px; font-weight: 600;">+15.4% vs last month</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Expiring Soon</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">156</div>
                  <div style="font-size: 11px; color: #F59E0B; margin-top: 2px; font-weight: 600;">+2.1% vs last week</div>
                </div>
              </div>
              
              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search by name, phone number, or user ID..." value="Arjun" />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Status: All</option><option selected>Active</option><option>Suspended</option><option>Blocked</option><option>Expired</option></select>
                  <select class="figma-select-pill"><option>Access Type: Paid</option><option>Trial</option><option>Alumni</option></select>
                  <select class="figma-select-pill"><option>Community: Nifty</option><option>Equity</option><option>BNF</option></select>
                  <select class="figma-select-pill"><option>Sub-community: Options</option><option>Intraday</option><option>Futures</option></select>
                  <select class="figma-select-pill"><option>Date Range: Last 30 Days</option></select>
                  <span style="color:#2563EB; font-size:12px; cursor:pointer; font-weight:600;">Reset Filters</span>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th><input type="checkbox" /></th>
                      <th>USER ID</th>
                      <th>NAME</th>
                      <th>PHONE</th>
                      <th>STATUS</th>
                      <th>ACCESS</th>
                      <th>COMMUNITY</th>
                      <th>SUB-COMM</th>
                      <th>EXPIRY DATE</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><input type="checkbox" /></td>
                      <td class="figma-user-id">USR-001</td>
                      <td class="figma-user-name">Arjun Mehta</td>
                      <td>+91 98***210</td>
                      <td><span class="figma-badge-status active">Active</span></td>
                      <td><span class="figma-badge-access paid">Paid</span></td>
                      <td>Nifty</td>
                      <td>Options</td>
                      <td>15 Mar 2025</td>
                      <td><button class="figma-btn-action">View</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 2. User Details Screen
    renderFigmaUserDetailsScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#3B82F6; color:white;">SCREEN 2</span>
            <span>User Details Screen (Profile Info, Entitlements & Audit Trail)</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div style="background-color: #F8FAFC; padding: 24px; font-family: var(--font-family); color: #1E293B;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
              <div style="color: #2563EB; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px;">
                <i data-lucide="arrow-left" style="width: 16px; height: 16px;"></i> Back to User Management
              </div>
            </div>

            <div style="background: white; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
              <div style="display: flex; align-items: center; gap: 16px;">
                <div style="width: 56px; height: 56px; border-radius: 50%; background: #DBEAFE; color: #1D4ED8; font-weight: 800; font-size: 20px; display: flex; align-items: center; justify-content: center;">
                  AM
                </div>
                <div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <h2 style="font-size: 22px; font-weight: 800; color: #0F172A;">Arjun Mehta</h2>
                    <span class="figma-badge-access paid">Paid</span>
                    <span class="figma-badge-status active">Active</span>
                  </div>
                  <div style="font-size: 13px; color: #64748B; margin-top: 4px; display: flex; gap: 12px;">
                    <span>ID: USR-001</span>
                    <span>|</span>
                    <span>+91 98765 43210</span>
                    <span>|</span>
                    <span>arjun@example.com</span>
                  </div>
                </div>
              </div>

              <div style="display: flex; gap: 10px;">
                <button style="background: #F59E0B; color: white; border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700; cursor: pointer;">Suspend User</button>
                <button style="background: #EF4444; color: white; border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700; cursor: pointer;">Block User</button>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 3. User Access Management Screen
    renderFigmaAccessScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#10B981; color:white;">FIGMA DESIGN SCREEN</span>
            <span>User Access Management</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item active"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>User Access Management</h2>
                  <p>Manage user subscriptions, access types, start dates, expiry dates, and trial extensions.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Access Data</button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 6px 12px; font-weight: 700;">Trial Extend (Selected)</button>
                </div>
              </div>
              
              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search by name, phone number, or user ID..." value="Arjun" />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Status: All</option><option selected>Active</option></select>
                  <select class="figma-select-pill"><option>Access Type: All</option><option selected>Paid</option></select>
                  <select class="figma-select-pill"><option>Community: All</option><option selected>Nifty</option></select>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th><input type="checkbox" /></th>
                      <th>USER ID</th>
                      <th>USER NAME</th>
                      <th>COMMUNITY</th>
                      <th>SUB-COMM</th>
                      <th>CURRENT ACCESS</th>
                      <th>START DATE</th>
                      <th>EXPIRY DATE</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><input type="checkbox" /></td>
                      <td class="figma-user-id">USR-001</td>
                      <td class="figma-user-name">Arjun Mehta</td>
                      <td>Nifty</td>
                      <td>Options</td>
                      <td><span class="figma-badge-access paid">Paid</span></td>
                      <td>15 Jan 2025</td>
                      <td>15 Jul 2025</td>
                      <td><span class="figma-badge-status active">Active</span></td>
                      <td><button class="figma-btn-action">Update Access</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 4. Communities Management Screen
    renderFigmaCommunityScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#8B5CF6; color:white;">FIGMA DESIGN SCREEN</span>
            <span>communities-management</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item active"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Communities Management</h2>
                  <p>Manage communities, sub-communities, access types, and research analyst assignments.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Data</button>
                  <button class="figma-btn-action" style="padding: 6px 10px; font-size: 12px;"><i data-lucide="rotate-cw"></i></button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 8px 16px; font-weight: 700;"><i data-lucide="plus"></i> Add Community</button>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Total Communities</div>
                  <div style="font-size: 24px; font-weight: 800; color: #0F172A; margin-top: 4px;">4</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Active Communities</div>
                  <div style="font-size: 24px; font-weight: 800; color: #10B981; margin-top: 4px;">2</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Deactivated Communities</div>
                  <div style="font-size: 24px; font-weight: 800; color: #F59E0B; margin-top: 4px;">1</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Archived Communities</div>
                  <div style="font-size: 24px; font-weight: 800; color: #64748B; margin-top: 4px;">1</div>
                </div>
              </div>
              
              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search by community name, sub-community name, or RA name..." />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Community: All Communities</option></select>
                  <select class="figma-select-pill"><option>Status: All</option></select>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th>COMMUNITY NAME</th>
                      <th>ACCESS TYPE</th>
                      <th>MEMBERS</th>
                      <th>ASSIGNED RA</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style="background:#F8FAFC;">
                      <td class="figma-user-name" style="font-weight:700;"><i data-lucide="chevron-down" style="width:14px; height:14px; vertical-align:middle; margin-right:4px;"></i> Nifty</td>
                      <td><span class="figma-badge-access paid">Paid</span></td>
                      <td style="font-weight:700;">2,847</td>
                      <td>Raj K., Amit S. <span style="background:#E2E8F0; padding:2px 4px; border-radius:4px; font-size:10px;">+1</span></td>
                      <td><span class="figma-badge-status active">Active</span></td>
                      <td>
                        <div style="display: flex; gap: 6px;">
                          <button class="figma-btn-action">Edit</button>
                          <button class="figma-btn-action" style="background:#FEF3C7; color:#D97706; border:none;">Deactivate</button>
                          <button class="figma-btn-action" style="background:#FEE2E2; color:#EF4444; border:none;">Archive</button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 5. Research Analyst Directory Screen
    renderFigmaRaScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#F59E0B; color:white;">FIGMA DESIGN SCREEN</span>
            <span>ra-directory</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item active"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Research Analysts</h2>
                  <p>Manage Research Analysts, community assignments, permissions, and operational status.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Data</button>
                  <button class="figma-btn-action" style="padding: 6px 10px; font-size: 12px;"><i data-lucide="rotate-cw"></i></button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 8px 16px; font-weight: 700;"><i data-lucide="user-plus"></i> Add New Research Analyst</button>
                </div>
              </div>
              
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Total Research Analysts</div>
                  <div style="font-size: 24px; font-weight: 800; color: #0F172A; margin-top: 4px;">156</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Active RAs</div>
                  <div style="font-size: 24px; font-weight: 800; color: #10B981; margin-top: 4px;">128</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Disabled RAs</div>
                  <div style="font-size: 24px; font-weight: 800; color: #F59E0B; margin-top: 4px;">18</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Archived RAs</div>
                  <div style="font-size: 24px; font-weight: 800; color: #64748B; margin-top: 4px;">10</div>
                </div>
              </div>

              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search by name, RA code, mobile, email..." />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Status: All</option></select>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th>RA CODE</th>
                      <th>NAME</th>
                      <th>PHONE NUMBER</th>
                      <th>ASSIGNED COMMUNITIES</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="figma-user-id">RA-2024-0042</td>
                      <td class="figma-user-name">Amit Sharma</td>
                      <td>+91 ***-***-4567</td>
                      <td><span class="figma-badge-access paid">Nifty</span></td>
                      <td><span class="figma-badge-status active">Active</span></td>
                      <td><button class="figma-btn-action">View</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 6. Payments Ledger Screen
    renderFigmaPaymentsScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#10B981; color:white;">FIGMA DESIGN SCREEN</span>
            <span>Payments Ledger & Reconciliations Screen</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item active"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Payments</h2>
                  <p>Track all recorded payments, manual entries, and real-time transaction statuses.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Payments</button>
                  <button class="figma-btn-action" style="padding: 6px 10px; font-size: 12px;"><i data-lucide="rotate-cw"></i></button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 8px 16px; font-weight: 700;"><i data-lucide="plus"></i> Add Manual Payment</button>
                </div>
              </div>
              
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Recorded Revenue</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">₹18,45,200</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Successful Payments</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">342</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Failed Payments</div>
                  <div style="font-size: 22px; font-weight: 800; color: #EF4444; margin-top: 4px;">18</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Pending Payments</div>
                  <div style="font-size: 22px; font-weight: 800; color: #F59E0B; margin-top: 4px;">7</div>
                </div>
              </div>

              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search by Txn ID, User Name, Email, or Admin recorder..." value="amit.desai" />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Status: All</option></select>
                  <select class="figma-select-pill"><option>Payment Mode: All</option></select>
                  <select class="figma-select-pill"><option>Access Type: Paid Access</option></select>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th>TRANSACTION ID</th>
                      <th>USER</th>
                      <th>AMOUNT</th>
                      <th>PAYMENT MODE</th>
                      <th>ACCESS TYPE</th>
                      <th>PAYMENT STATUS</th>
                      <th>RECORDED BY</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="figma-user-id">TXN-90284712</td>
                      <td class="figma-user-name">Amit Desai</td>
                      <td style="font-weight: 700;">₹12,500</td>
                      <td>UPI</td>
                      <td>Paid Access</td>
                      <td><span class="figma-badge-status active">Successful</span></td>
                      <td>Rahul Sharma (Admin)</td>
                      <td><button class="figma-btn-action">View</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 7. Reports & Exports Screen
    renderFigmaReportsScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#2563EB; color:white;">FIGMA DESIGN SCREEN</span>
            <span>export-files</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item active"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Export Files</h2>
                  <p>Manage, audit, and download your system-generated exports and manual reports.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 10px; font-size: 12px;"><i data-lucide="rotate-cw"></i></button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 8px 16px; font-weight: 700;"><i data-lucide="file-plus"></i> Generate New Export</button>
                </div>
              </div>

              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search exports by file name or creator..." />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Module: All Modules</option><option>User Management</option><option>Payments</option><option>Communities</option><option>Audit Logs</option><option>Research Analysts</option><option>Access Management</option></select>
                  <select class="figma-select-pill"><option>Export Type: All Types</option><option>XLSX</option><option>PDF</option><option>CSV</option></select>
                  <select class="figma-select-pill"><option>Created By: All Staff</option></select>
                  <select class="figma-select-pill"><option>Date Range: Last 30 Days</option></select>
                  <select class="figma-select-pill"><option>Status: Ready</option><option>Processing</option><option>Failed</option></select>
                  <span style="color:#2563EB; font-size:12px; cursor:pointer; font-weight:600;">Reset Filters</span>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th>FILE NAME</th>
                      <th>MODULE</th>
                      <th>TYPE</th>
                      <th>CREATED BY</th>
                      <th>DATE CREATED</th>
                      <th>SIZE</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="figma-user-name" style="font-weight:700;"><i data-lucide="file-spreadsheet" style="width:14px; height:14px; color:#10B981; vertical-align:middle; margin-right:6px;"></i> users_export_active_20241101.xlsx</td>
                      <td>User Management</td>
                      <td><span class="figma-badge-access paid" style="background:#E0F2FE; color:#0369A1;">XLSX</span></td>
                      <td>Rahul Sharma</td>
                      <td>Nov 01, 2024 10:30 AM</td>
                      <td>4.2 MB</td>
                      <td><span class="figma-badge-status active">Ready</span></td>
                      <td><button class="figma-btn-action"><i data-lucide="download"></i> Download</button></td>
                    </tr>
                    <tr>
                      <td class="figma-user-name" style="font-weight:700;"><i data-lucide="file-text" style="width:14px; height:14px; color:#EF4444; vertical-align:middle; margin-right:6px;"></i> payments_ledger_q3_2024.pdf</td>
                      <td>Payments</td>
                      <td><span class="figma-badge-access paid" style="background:#FEE2E2; color:#B91C1C;">PDF</span></td>
                      <td>Priya Patel</td>
                      <td>Oct 31, 2024 04:15 PM</td>
                      <td>12.8 MB</td>
                      <td><span class="figma-badge-status active">Ready</span></td>
                      <td><button class="figma-btn-action"><i data-lucide="download"></i> Download</button></td>
                    </tr>
                    <tr>
                      <td class="figma-user-name" style="font-weight:700;"><i data-lucide="file-spreadsheet" style="width:14px; height:14px; color:#F59E0B; vertical-align:middle; margin-right:6px;"></i> community_engagement_nifty.csv</td>
                      <td>Communities</td>
                      <td><span class="figma-badge-access paid" style="background:#FEF3C7; color:#B45309;">CSV</span></td>
                      <td>Amit Sharma</td>
                      <td>Oct 30, 2024 11:00 AM</td>
                      <td>840 KB</td>
                      <td><span class="figma-badge-status active">Ready</span></td>
                      <td><button class="figma-btn-action"><i data-lucide="download"></i> Download</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px; font-size: 12px; color: #64748B;">
                <div>Showing 1-8 of 24 records</div>
                <div style="display: flex; gap: 6px; align-items: center;">
                  <span>Previous</span>
                  <span style="background: #2563EB; color: white; padding: 4px 8px; border-radius: 4px; font-weight: 700;">1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>Next</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 8. Feedback & Support Desk Screen
    renderFigmaFeedbackScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#EC4899; color:white;">FIGMA DESIGN SCREEN</span>
            <span>App Logout Feedback & Support Desk</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item active"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Feedback & Support Desk</h2>
                  <p>App logout feedback analytics, sentiment metrics, moderation actions, and user resolution workflows.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Feedback Data</button>
                  <button class="figma-btn-action" style="padding: 6px 10px; font-size: 12px;"><i data-lucide="rotate-cw"></i></button>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Total Feedback</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">1,247</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Positive Sentiment</div>
                  <div style="font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px;">68%</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Negative Sentiment</div>
                  <div style="font-size: 22px; font-weight: 800; color: #EF4444; margin-top: 4px;">22%</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Average Rating</div>
                  <div style="font-size: 22px; font-weight: 800; color: #F59E0B; margin-top: 4px;">4.2 ★</div>
                </div>
              </div>

              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search user comments, error tags, or app version..." />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Sentiment: All</option></select>
                  <select class="figma-select-pill"><option>Reason: All</option></select>
                  <select class="figma-select-pill"><option>Period: Last 30 Days</option></select>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th>USER</th>
                      <th>EMOJI / SENTIMENT</th>
                      <th>REASON / TYPE</th>
                      <th>VERBATIM MESSAGE</th>
                      <th>APP VERSION</th>
                      <th>SUBMISSION DATE</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="figma-user-name">Amit Patel</td>
                      <td><span class="figma-badge-status active">😊 Positive</span></td>
                      <td>End of Shift</td>
                      <td>Smoothest experience I've had. The logs export extremely fast now...</td>
                      <td>v2.4.1</td>
                      <td>Today, 14:22</td>
                      <td><button class="figma-btn-action">Review</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 9. Content Management System Screen
    renderFigmaContentScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#8B5CF6; color:white;">FIGMA DESIGN SCREEN</span>
            <span>Content Management System</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item active"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Content Management</h2>
                  <p>Manage FAQ & MMTC video content, YouTube link validation, category ordering, and publishing rules.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Content</button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 8px 16px; font-weight: 700;"><i data-lucide="plus"></i> Add YouTube Video</button>
                </div>
              </div>

              <!-- 6 KPI Cards -->
              <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-bottom: 20px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Total Videos</div>
                  <div style="font-size: 18px; font-weight: 800; color: #0F172A; margin-top: 2px;">248</div>
                  <div style="font-size: 10px; color: #64748B;">All uploaded assets</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">YouTube Links</div>
                  <div style="font-size: 18px; font-weight: 800; color: #2563EB; margin-top: 2px;">235</div>
                  <div style="font-size: 10px; color: #64748B;">Active feeds</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Published</div>
                  <div style="font-size: 18px; font-weight: 800; color: #10B981; margin-top: 2px;">189</div>
                  <div style="font-size: 10px; color: #10B981;">Live for subscribers</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Drafts</div>
                  <div style="font-size: 18px; font-weight: 800; color: #F59E0B; margin-top: 2px;">34</div>
                  <div style="font-size: 10px; color: #F59E0B;">Work in progress</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Archived</div>
                  <div style="font-size: 18px; font-weight: 800; color: #64748B; margin-top: 2px;">25</div>
                  <div style="font-size: 10px; color: #64748B;">Soft deleted</div>
                </div>
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Restorable</div>
                  <div style="font-size: 18px; font-weight: 800; color: #8B5CF6; margin-top: 2px;">12</div>
                  <div style="font-size: 10px; color: #8B5CF6;">Eligible for rollback</div>
                </div>
              </div>

              <!-- Category Navigation Tabs -->
              <div style="display: flex; gap: 12px; border-bottom: 2px solid #E2E8F0; margin-bottom: 16px; font-size: 13px; font-weight: 700;">
                <span style="color: #2563EB; border-bottom: 2px solid #2563EB; padding-bottom: 8px; cursor: pointer;">All Content (248)</span>
                <span style="color: #64748B; padding-bottom: 8px; cursor: pointer;">FAQ Videos (142)</span>
                <span style="color: #64748B; padding-bottom: 8px; cursor: pointer;">MMTC Videos (106)</span>
              </div>

              <div class="figma-filter-card">
                <input type="text" class="figma-search-input" placeholder="Search by video title, YouTube ID..." />
                <div class="figma-dropdown-row">
                  <select class="figma-select-pill"><option>Status: All</option><option>Published</option><option>Draft</option><option>Archived</option></select>
                  <select class="figma-select-pill"><option>Category: All</option><option>FAQ</option><option>MMTC</option></select>
                  <span style="color:#2563EB; font-size:12px; cursor:pointer; font-weight:600;">Clear Filters</span>
                  <button class="figma-btn-apply">Apply Filters</button>
                </div>
              </div>
              
              <div class="figma-table-container">
                <table class="figma-table">
                  <thead>
                    <tr>
                      <th>THUMBNAIL</th>
                      <th>VIDEO TITLE</th>
                      <th>CATEGORY</th>
                      <th>YOUTUBE ID</th>
                      <th>ORDER</th>
                      <th>STATUS</th>
                      <th>CREATED DATE</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><div style="width:50px; height:30px; background:#CBD5E1; border-radius:4px; display:flex; align-items:center; justify-content:center; color:#475569; font-size:10px;"><i data-lucide="play" style="width:12px; height:12px;"></i></div></td>
                      <td class="figma-user-name" style="font-weight:700;">How to Place Orders</td>
                      <td><span class="figma-badge-access paid" style="background:#E0F2FE; color:#0369A1;">FAQ</span></td>
                      <td class="figma-user-id">dQw4w9WgXcQ</td>
                      <td>1</td>
                      <td><span class="figma-badge-status active">Published</span></td>
                      <td>15 Oct 2024</td>
                      <td>
                        <div style="display: flex; gap: 4px;">
                          <button class="figma-btn-action">Edit</button>
                          <button class="figma-btn-action" style="background:#FEF3C7; color:#D97706; border:none;">Unpublish</button>
                          <button class="figma-btn-action" style="background:#FEE2E2; color:#EF4444; border:none;">Archive</button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // 10. Admin Roles & Permissions Screen (roles-overview)
    renderFigmaRolesScreen(container) {
      container.innerHTML = `
        <div class="screenshot-stack-header">
          <div class="screenshot-title-info">
            <span class="screenshot-index-tag" style="background-color:#4F46E5; color:white;">FIGMA DESIGN SCREEN</span>
            <span>roles-overview</span>
          </div>
        </div>
        <div class="screenshot-image-container">
          <div class="figma-container">
            <div class="figma-sidebar">
              <div class="figma-brand">
                <div class="figma-brand-box">TG</div>
                <span>TG Levels</span>
              </div>
              <div class="figma-nav-item"><i data-lucide="layout-dashboard"></i> Dashboard</div>
              <div class="figma-nav-item"><i data-lucide="bar-chart-2"></i> Stats</div>
              <div class="figma-nav-item"><i data-lucide="pie-chart"></i> Business Analytics</div>
              <div class="figma-nav-item"><i data-lucide="users"></i> User Management</div>
              <div class="figma-nav-item"><i data-lucide="shield-check"></i> Access Management</div>
              <div class="figma-nav-item"><i data-lucide="layers"></i> Community Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="user-check"></i> Research Analyst Mgmt</div>
              <div class="figma-nav-item"><i data-lucide="credit-card"></i> Payments</div>
              <div class="figma-nav-item"><i data-lucide="file-text"></i> Reports & Exports</div>
              <div class="figma-nav-item"><i data-lucide="help-circle"></i> Feedback & Support</div>
              <div class="figma-nav-item"><i data-lucide="folder"></i> Content Management</div>
              <div class="figma-nav-item active"><i data-lucide="user-cog"></i> Admin Roles</div>
              <div class="figma-nav-item"><i data-lucide="bell"></i> Notifications <span class="figma-badge">3</span></div>
              <div class="figma-nav-item"><i data-lucide="settings"></i> Settings</div>
            </div>
            
            <div class="figma-main">
              <!-- Top Navbar Header with Search -->
              <div style="display: flex; justify-content: space-between; align-items: center; background: white; padding: 12px 20px; border-bottom: 1px solid #E2E8F0; margin: -20px -20px 20px -20px;">
                <div style="font-size: 12px; color: #64748B;">
                  <span style="color: #64748B;">Dashboard</span> / <span style="color: #2563EB; font-weight: 600;">Research Analyst Mgmt</span>
                </div>
                <div style="display: flex; align-items: center; gap: 16px;">
                  <div style="position: relative;">
                    <input type="text" placeholder="Search policies, roles, permissions..." style="padding: 6px 12px 6px 30px; border: 1px solid #E2E8F0; border-radius: 6px; font-size: 12px; width: 260px;" />
                    <i data-lucide="search" style="position: absolute; left: 8px; top: 7px; width: 14px; height: 14px; color: #94A3B8;"></i>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 28px; height: 28px; border-radius: 50%; background: #3B82F6; color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 11px;">RS</div>
                    <div>
                      <div style="font-size: 12px; font-weight: 700; color: #0F172A;">Rahul Sharma</div>
                      <div style="font-size: 9px; color: #2563EB; font-weight: 700;">SUPER ADMIN</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Main Page Title Header & Action Buttons -->
              <div class="figma-header-row">
                <div class="figma-title-block">
                  <h2>Roles and Permissions</h2>
                  <p>Manage administrative roles permissions and access control.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="download"></i> Export Matrix</button>
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="copy"></i> Clone Role</button>
                  <button class="figma-btn-action" style="padding: 6px 12px; font-size: 12px;"><i data-lucide="save"></i> Save Draft</button>
                  <button class="figma-btn-action" style="background-color: #2563EB; color: white; border: none; padding: 8px 16px; font-weight: 700;"><i data-lucide="check-circle"></i> Publish Role</button>
                </div>
              </div>

              <!-- Role Detail Overview Card -->
              <div style="background: white; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); position: relative;">
                <!-- Role Actions Floating Pills -->
                <div style="position: absolute; right: 20px; top: 20px; display: flex; gap: 6px;">
                  <span style="background: #F1F5F9; color: #475569; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer;">Archive</span>
                  <span style="background: #F1F5F9; color: #475569; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer;">Duplicate</span>
                  <span style="background: #2563EB; color: white; padding: 4px 12px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">Edit Role</span>
                </div>

                <div style="margin-bottom: 16px;">
                  <h3 style="font-size: 18px; font-weight: 800; color: #0F172A;">Super Admin</h3>
                  <p style="font-size: 12px; color: #64748B; margin-top: 2px;">View role specification, metadata and operational boundaries.</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; border-top: 1px dashed #E2E8F0; padding-top: 16px;">
                  <div>
                    <div style="font-size: 10px; color: #94A3B8; font-weight: 700; text-transform: uppercase;">ROLE NAME</div>
                    <div style="font-size: 13px; font-weight: 700; color: #0F172A; margin-top: 2px;">Super Admin</div>
                    <div style="margin-top: 8px;">
                      <div style="font-size: 10px; color: #94A3B8; font-weight: 700; text-transform: uppercase;">STATUS</div>
                      <span class="figma-badge-status active" style="margin-top: 2px; display: inline-block;">Active</span>
                    </div>
                  </div>

                  <div style="grid-column: span 2;">
                    <div style="font-size: 10px; color: #94A3B8; font-weight: 700; text-transform: uppercase;">DESCRIPTION</div>
                    <div style="font-size: 12px; color: #334155; margin-top: 2px; line-height: 1.4;">Full administrative access with zero restriction. Can manage system configs, staff members, permissions, custom communities, and payment systems.</div>
                  </div>

                  <div>
                    <div style="font-size: 10px; color: #94A3B8; font-weight: 700; text-transform: uppercase;">CREATED DATE</div>
                    <div style="font-size: 12px; color: #475569; margin-top: 2px;">Jan 12, 2024</div>
                    <div style="margin-top: 8px;">
                      <div style="font-size: 10px; color: #94A3B8; font-weight: 700; text-transform: uppercase;">LAST MODIFIED</div>
                      <div style="font-size: 12px; color: #475569; margin-top: 2px;">Feb 28, 2024 14:32 PM</div>
                    </div>
                    <div style="margin-top: 8px;">
                      <div style="font-size: 10px; color: #94A3B8; font-weight: 700; text-transform: uppercase;">CREATED BY</div>
                      <div style="font-size: 12px; color: #475569; margin-top: 2px;">System Core</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Full-width Create New Role Button -->
              <div style="border: 2px dashed #93C5FD; border-radius: 8px; padding: 10px; text-align: center; color: #2563EB; font-weight: 700; font-size: 13px; margin-bottom: 20px; cursor: pointer; background: #EFF6FF;">
                <i data-lucide="plus" style="width: 16px; height: 16px; vertical-align: middle; margin-right: 4px;"></i> Create New Role
              </div>

              <!-- 3 Role Metric Summary Cards -->
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.03); position: relative;">
                  <div style="position: absolute; right: 14px; top: 14px; width: 8px; height: 8px; border-radius: 50%; background: #2563EB;"></div>
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Assigned Users</div>
                  <div style="font-size: 20px; font-weight: 800; color: #0F172A; margin-top: 4px;">42 Staff Members</div>
                  <div style="font-size: 11px; color: #64748B; margin-top: 2px;">Currently active with this security clearance level</div>
                </div>

                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.03); position: relative;">
                  <div style="position: absolute; right: 14px; top: 14px; width: 8px; height: 8px; border-radius: 50%; background: #10B981;"></div>
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Associated Routes</div>
                  <div style="font-size: 20px; font-weight: 800; color: #0F172A; margin-top: 4px;">186 Registered API Endpoints</div>
                  <div style="font-size: 11px; color: #64748B; margin-top: 2px;">Undergoing runtime policy checks for the selected role</div>
                </div>

                <div style="background: white; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.03); position: relative;">
                  <div style="position: absolute; right: 14px; top: 14px; width: 8px; height: 8px; border-radius: 50%; background: #F59E0B;"></div>
                  <div style="font-size: 12px; color: #64748B; font-weight: 600;">Permission Weight</div>
                  <div style="font-size: 20px; font-weight: 800; color: #0F172A; margin-top: 4px;">98% Access Coverage</div>
                  <div style="font-size: 11px; color: #64748B; margin-top: 2px;">Critical controls enabled globally on parent components</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    renderApiDrawer(drawerEl, pin) {
      if (!pin) {
        drawerEl.classList.remove('open');
        return;
      }

      drawerEl.classList.add('open');

      let statusClass = "status-connected";
      if (pin.implementationStatus === "API AVAILABLE") statusClass = "status-available";

      const defaultResponseIndex = 0;
      const currentResponse = pin.responses[defaultResponseIndex] || { statusCode: 200, jsonBody: {} };

      drawerEl.innerHTML = `
        <div class="drawer-header">
          <div>
            <div class="method-path-row">
              <span class="method-badge ${pin.method}">${pin.method}</span>
              <span class="endpoint-path">${pin.endpoint}</span>
            </div>
            <h3 class="drawer-title">${pin.title}</h3>
            <p class="drawer-description">${pin.description}</p>
          </div>
          <button class="btn-close-drawer" id="btn-close-drawer"><i data-lucide="x"></i></button>
        </div>

        <div class="drawer-content">
          <div class="meta-pills-row">
            <div class="pill-meta ${statusClass}">
              <i data-lucide="circle-dot"></i> ${pin.implementationStatus}
            </div>
            <div class="pill-meta pill-permission">
              <i data-lucide="lock"></i> ${pin.permission || 'Public'}
            </div>
          </div>

          ${pin.queryParams && pin.queryParams.length > 0 ? `
            <div class="drawer-section">
              <div class="section-label">QUERY PARAMETERS</div>
              <table class="params-table">
                <thead><tr><th>PARAMETER</th><th>TYPE</th><th>DESCRIPTION</th></tr></thead>
                <tbody>
                  ${pin.queryParams.map(q => `
                    <tr>
                      <td><span class="param-name">${q.name}</span></td>
                      <td><span class="param-type">${q.type}</span></td>
                      <td><div class="param-desc">${q.description}</div></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}

          ${pin.sampleRequestBody ? `
            <div class="drawer-section">
              <div class="section-label">SAMPLE REQUEST PAYLOAD</div>
              <div class="json-box-container">
                <div class="json-code-content" style="max-height: 140px;">${highlightJson(pin.sampleRequestBody)}</div>
              </div>
            </div>
          ` : ''}

          <div class="drawer-section">
            <div class="section-label"><span>EXPECTED RESPONSE (WHAT THE FRONTEND VALIDATES)</span></div>
            <div class="json-box-container">
              <div class="json-box-header">
                <div class="json-status-tabs" id="response-tabs-container">
                  ${pin.responses.map((res, idx) => `
                    <button class="tab-status-code ${res.statusCode >= 400 ? 'tab-error' : ''} ${idx === defaultResponseIndex ? 'active' : ''}" data-index="${idx}">
                      ${res.statusCode} · ${res.label ? res.label.split('-')[1] || 'Response' : 'Response'}
                    </button>
                  `).join('')}
                </div>
                <button class="btn-copy-json" id="btn-copy-json"><i data-lucide="copy"></i> Copy</button>
              </div>
              <div class="json-code-content" id="json-code-view">${highlightJson(currentResponse.jsonBody)}</div>
            </div>
          </div>

          ${pin.businessNotes && pin.businessNotes.length > 0 ? `
            <div class="drawer-section">
              <div class="section-label">BUSINESS & SPECIFICATION NOTES</div>
              <ul class="notes-list">${pin.businessNotes.map(n => `<li>${n}</li>`).join('')}</ul>
            </div>
          ` : ''}
        </div>
      `;

      if (window.lucide) lucide.createIcons();

      document.getElementById('btn-close-drawer').addEventListener('click', () => {
        drawerEl.classList.remove('open');
      });

      document.getElementById('btn-copy-json').addEventListener('click', function() {
        const activeTab = drawerEl.querySelector('.tab-status-code.active');
        const activeIdx = activeTab ? parseInt(activeTab.dataset.index) : 0;
        const targetResponse = pin.responses[activeIdx] || currentResponse;
        const text = JSON.stringify(targetResponse.jsonBody, null, 2);
        navigator.clipboard.writeText(text).then(() => {
          this.innerHTML = `<i data-lucide="check"></i> Copied!`;
          if (window.lucide) lucide.createIcons();
          setTimeout(() => {
            this.innerHTML = `<i data-lucide="copy"></i> Copy`;
            if (window.lucide) lucide.createIcons();
          }, 2000);
        });
      });

      const tabBtns = drawerEl.querySelectorAll('.tab-status-code');
      tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
          tabBtns.forEach(b => b.classList.remove('active'));
          this.classList.add('active');
          const idx = parseInt(this.dataset.index);
          const selResponse = pin.responses[idx];
          if (selResponse) {
            document.getElementById('json-code-view').innerHTML = highlightJson(selResponse.jsonBody);
          }
        });
      });
    }
  };
})();
