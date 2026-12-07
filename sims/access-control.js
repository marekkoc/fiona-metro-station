// Fiona Metro-Style Simulation - Access control (AC.php): detailed simulation, opened from the map (tutorials.js)
// Created: 2026-12-07, Created with: Claude Opus 5.5 (claude-opus-5-5), effort: low
// Placeholder: the frame of the scene only. Planned: User -> login page -> AC.php (check_logged, check_permission)
// -> module; passwords.json (users, roles, permissions); audit.log (failed checks); Admin line (addUser, addRoleToUser).

SIM_SCENES.access = {
  draw(layer, { view, module }) {
    const [x, y, w, h] = view, pad = 20;
    el("rect", { x: x + pad, y: y + pad, width: w - 2 * pad, height: h - 2 * pad, rx: 16, class: "sim-backdrop" }, layer);
    el("text", { x: x + w / 2, y: y + 90, "text-anchor": "middle", class: "sim-title" }, layer).textContent = "Access control (AC.php)";
    const lines = [
      module ? `${module.name}: login + permission ${module.access}` : "Modules with a padlock: login + permission",
      "Simulation coming soon",
    ];
    lines.forEach((t, i) =>
      el("text", { x: x + w / 2, y: y + 150 + i * 32, "text-anchor": "middle", class: "sim-text" }, layer).textContent = t);
  },
};
