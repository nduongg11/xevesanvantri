const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const frontend = fs.readFileSync(path.join(root, 'assets/js/27-peakzone-tournaments.js'), 'utf8');
const backend = fs.readFileSync(path.join(root, 'supabase/functions/pz-tournaments/index.ts'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

if (!frontend.includes('loggedInGuestIdentity()')) throw new Error('Missing stable PEAKZONE login identity reader.');
if (!frontend.includes("pz_guest_session_persistent_v2")) throw new Error('Missing persisted signed-in session fallback.');
if (frontend.includes('return { p_token: ctx.token }')) throw new Error('Tournament UI still falls back to lobby-presence token.');
if (!backend.includes('persistentGuestAuth(')) throw new Error('Backend is not validating the stable PEAKZONE session.');
if (backend.includes('guestAuth(db, String(input.p_token))') || backend.includes('guestAuth(db,String(input.p_token))')) throw new Error('Backend still accepts lobby-presence token.');
if (backend.includes(".from('pz_lobby_members')")) throw new Error('Tournament auth must not require lobby presence.');
if (!backend.includes(".eq('status','active')") || !backend.includes(".eq('phone_hash',phoneHash)")) throw new Error('Backend must validate active session and matching phone hash.');
if (!html.includes('20261225-login-only-03')) throw new Error('Tournament module cache version was not bumped.');
console.log('PASS: tournament access uses logged-in PEAKZONE session only; no lobby presence/token dependency; active session + phone hash still validated.');
