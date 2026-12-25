const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'assets/js/27-peakzone-tournaments.js'), 'utf8');

for (const text of [
  'id="gSecRegister"',
  'id="gSecTournament"',
  'id="pztGuestTournamentList"',
  'Xem giải đang mở & đăng ký',
  'Thông tin giải đấu Vân Trì'
]) {
  if (!html.includes(text)) throw new Error(`Guest tournament UI missing: ${text}`);
}
for (const text of [
  'function guestTournamentCard(t)',
  'async function renderGuestTournamentSection(force=false)',
  'function participantProgressMarkup(detail)',
  'activePublicTab=\'overview\';await refreshCurrent();',
  'Đã gửi đăng ký thành công. Trạng thái hiện tại: chờ chủ sân duyệt.'
]) {
  if (!js.includes(text)) throw new Error(`Tournament progression feature missing: ${text}`);
}
console.log('PASS: guest Registration tab, public Tournament information tab, registration action and post-registration progress panel are present.');
