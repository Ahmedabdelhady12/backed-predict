module.exports = (SettingsRepo) => ({
  getAll() {
    const rows = SettingsRepo.getAll();
    const settings = {};
    for (const { key, value } of rows) {
      settings[key] = value === 'true' ? true : value === 'false' ? false : value;
    }
    return settings;
  },

  update(data) {
    const entries = [];
    for (const [key, value] of Object.entries(data)) {
      const strVal = typeof value === 'boolean' ? String(value) : String(value);
      entries.push({ key, value: strVal });
    }
    SettingsRepo.setMany(entries);
    return this.getAll();
  },
});
