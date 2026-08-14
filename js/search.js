/* Global Search Engine & Command Palette */

(function() {
  window.SearchEngine = {
    searchAll(query) {
      if (!query || !query.trim()) return [];
      const term = query.toLowerCase().trim();
      const results = [];

      window.MODULE_CONTRACTS.forEach(mod => {
        const pins = window.PinManager.getModulePins(mod.id);
        
        // Search module name
        if (mod.name.toLowerCase().includes(term) || mod.screenTitle.toLowerCase().includes(term)) {
          results.push({
            type: "module",
            moduleId: mod.id,
            title: `Module: ${mod.name}`,
            subtitle: `${mod.apiCount} APIs documented`,
            pin: pins[0]
          });
        }

        // Search pins
        pins.forEach(pin => {
          const matchTitle = pin.title.toLowerCase().includes(term);
          const matchEndpoint = pin.endpoint.toLowerCase().includes(term);
          const matchMethod = pin.method.toLowerCase().includes(term);
          const matchPerm = pin.permission && pin.permission.toLowerCase().includes(term);
          const matchParam = pin.queryParams && pin.queryParams.some(q => q.name.toLowerCase().includes(term));

          if (matchTitle || matchEndpoint || matchMethod || matchPerm || matchParam) {
            results.push({
              type: "api",
              moduleId: mod.id,
              moduleName: mod.name,
              title: pin.title,
              subtitle: `${pin.method} ${pin.endpoint} (${pin.permission || 'Public'})`,
              pin: pin
            });
          }
        });
      });

      return results;
    }
  };
})();
