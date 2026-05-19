/**
 * MNUC Market — M-Pesa Frontend Payment Module
 * js/mpesa.js
 *
 * Include AFTER firebase-config.js and app.js on any page that takes payments:
 *   <script src="js/mpesa.js"></script>
 *
 * Usage:
 *   MpesaPay.showPaymentModal({
 *     db,
 *     amount:      50,
 *     label:       'Listing Fee',
 *     paymentType: 'listing_fee',   // listing_fee | promotion | premium | ticket | deposit
 *     listingId:   'abc123',
 *     userId:      currentUser.uid,
 *     onSuccess:   (receipt) => { toast('Paid! ' + receipt, 'success'); doNext(); },
 *     onFailure:   (reason)  => { toast(reason, 'error'); },
 *   });
 *
 * Flow:
 *   1. Modal opens → user enters phone → clicks Send Prompt
 *   2. Calls /.netlify/functions/mpesa-stk-push
 *   3. STK push arrives on customer's phone
 *   4. Polls Firestore every 3s (up to 90s) for transaction status:'completed'
 *   5. Calls onSuccess(receipt) or onFailure(reason)
 */

const MpesaPay = (() => {
  const ENDPOINT   = '/.netlify/functions/mpesa-stk-push';
  const POLL_MS    = 3000;
  const TIMEOUT_MS = 90000;

  // ── Validate Kenyan phone ─────────────────────────────────────────────────
  function validatePhone(phone) {
    const d = String(phone).replace(/\D/g, '');
    return (d.startsWith('0') && d.length === 10)
        || (d.startsWith('254') && d.length === 12)
        || (d.startsWith('7') && d.length === 9)
        || (d.startsWith('1') && d.length === 9);
  }

  // ── Poll Firestore for payment confirmation ───────────────────────────────
  async function pollForConfirmation(db, checkoutRequestId, { onTick }) {
    // Dynamic import Firebase (already loaded globally, this just resolves the module)
    const { collection, query, where, getDocs, limit } =
      await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');

    return new Promise((resolve, reject) => {
      const start = Date.now();
      const iv = setInterval(async () => {
        try {
          const elapsed = Date.now() - start;
          if (onTick) onTick(elapsed);

          if (elapsed > TIMEOUT_MS) {
            clearInterval(iv);
            reject(new Error('Payment timed out. The M-Pesa prompt may have expired. Please try again.'));
            return;
          }

          const q    = query(collection(db, 'transactions'), where('checkoutRequestId', '==', checkoutRequestId), limit(1));
          const snap = await getDocs(q);
          if (snap.empty) return;

          const tx = snap.docs[0].data();
          if (tx.status === 'completed') {
            clearInterval(iv);
            resolve({ receipt: tx.mpesaReceiptNumber || checkoutRequestId, txId: snap.docs[0].id });
          }
          if (tx.status === 'failed') {
            clearInterval(iv);
            reject(new Error('Payment failed or was cancelled. Please try again.'));
          }
        } catch (e) {
          // Network blip — keep polling
          console.warn('[MpesaPay] Poll error:', e.message);
        }
      }, POLL_MS);
    });
  }

  // ── Send STK Push ─────────────────────────────────────────────────────────
  async function currentAuthToken() {
    const [{ getApps }, { getAuth }] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js')
    ]);
    const app = getApps()[0];
    const user = app ? getAuth(app).currentUser : null;
    if (!user) throw new Error('Login required.');
    return user.getIdToken();
  }

  async function sendSTKPush({ phone, amount, listingId, paymentType, userId }) {
    const token = await currentAuthToken();
    const res  = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ phone, amount, listingId, paymentType, userId })
    });
    const data = await res.json();

    if (!res.ok || !data.ok) {
      if (data.code === 'MPESA_NOT_CONFIGURED') {
        throw new Error('M-Pesa payments are not yet activated on this site. Contact admin.');
      }
      throw new Error(data.error || 'STK Push failed. Please try again.');
    }
    return data.checkoutRequestId;
  }

  // ── Full payment modal UI ─────────────────────────────────────────────────
  function showPaymentModal({ db, amount, label, paymentType = 'listing_fee', listingId, userId, onSuccess, onFailure }) {
    document.getElementById('mnuc-pay-modal')?.remove();

    const modal = document.createElement('div');
    modal.id = 'mnuc-pay-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;font-family:inherit;';

    modal.innerHTML = `
      <div style="background:var(--bg1,#1a1a2e);border-radius:18px;padding:30px 26px;max-width:400px;width:100%;color:var(--text1,#e8eaf6);box-shadow:0 24px 80px rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.07);">
        <div style="font-size:1.25rem;font-weight:800;margin-bottom:4px;">💳 Pay via M-Pesa</div>
        <div style="font-size:.85rem;color:var(--text2,#9e9e9e);margin-bottom:22px;">${label} &nbsp;·&nbsp; <strong style="color:#f5c518;">KES ${Number(amount).toLocaleString('en-KE')}</strong></div>

        <div id="mnuc-pay-input-section">
          <label style="display:block;font-size:.75rem;font-weight:700;margin-bottom:6px;color:var(--text2,#9e9e9e);letter-spacing:.05em;text-transform:uppercase;">M-PESA PHONE NUMBER</label>
          <input id="mnuc-pp" type="tel" inputmode="numeric" placeholder="0712 345 678"
            style="width:100%;padding:13px 14px;border-radius:10px;border:1.5px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:var(--text1,#e8eaf6);font-size:1.05rem;box-sizing:border-box;margin-bottom:8px;outline:none;transition:border .2s;">
          <div id="mnuc-ps" style="font-size:.8rem;min-height:18px;margin-bottom:16px;color:var(--text2,#9e9e9e);text-align:center;"></div>
          <div style="display:flex;gap:10px;">
            <button id="mnuc-pc" style="flex:1;padding:12px;border-radius:10px;border:1.5px solid rgba(255,255,255,.18);background:transparent;color:var(--text1,#e8eaf6);cursor:pointer;font-size:.88rem;font-weight:600;">Cancel</button>
            <button id="mnuc-pb" style="flex:2;padding:12px;border-radius:10px;border:none;background:#25d366;color:#fff;font-weight:800;cursor:pointer;font-size:.95rem;transition:opacity .2s;">Send M-Pesa Prompt →</button>
          </div>
        </div>

        <div id="mnuc-pay-wait-section" style="display:none;text-align:center;">
          <div style="font-size:2rem;margin-bottom:10px;">📱</div>
          <div style="font-weight:700;margin-bottom:6px;">Check your phone</div>
          <div style="font-size:.85rem;color:var(--text2,#9e9e9e);margin-bottom:20px;">Enter your M-Pesa PIN to confirm <strong style="color:#f5c518;">KES ${Number(amount).toLocaleString('en-KE')}</strong></div>
          <div style="font-size:.78rem;color:var(--text2,#9e9e9e);margin-bottom:8px;">Waiting for confirmation… <span id="mnuc-pcd">90</span>s</div>
          <div style="height:6px;background:rgba(255,255,255,.1);border-radius:3px;overflow:hidden;margin-bottom:16px;">
            <div id="mnuc-ppb" style="height:100%;background:#25d366;width:100%;transition:width .5s ease;border-radius:3px;"></div>
          </div>
          <div style="font-size:.75rem;color:var(--text2,#9e9e9e);">Do not close this window</div>
        </div>

        <div id="mnuc-pay-done-section" style="display:none;text-align:center;">
          <div style="font-size:2.5rem;margin-bottom:10px;">✅</div>
          <div style="font-weight:800;font-size:1.1rem;margin-bottom:6px;">Payment Confirmed!</div>
          <div id="mnuc-receipt" style="font-size:.82rem;color:var(--text2,#9e9e9e);"></div>
        </div>
      </div>`;

    document.body.appendChild(modal);

    const inp     = modal.querySelector('#mnuc-pp');
    const btn     = modal.querySelector('#mnuc-pb');
    const cancel  = modal.querySelector('#mnuc-pc');
    const status  = modal.querySelector('#mnuc-ps');
    const inSec   = modal.querySelector('#mnuc-pay-input-section');
    const waitSec = modal.querySelector('#mnuc-pay-wait-section');
    const doneSec = modal.querySelector('#mnuc-pay-done-section');
    const cds     = modal.querySelector('#mnuc-pcd');
    const prg     = modal.querySelector('#mnuc-ppb');
    const recEl   = modal.querySelector('#mnuc-receipt');

    const setStatus = (msg, color = 'var(--text2,#9e9e9e)') => {
      status.textContent = msg; status.style.color = color;
    };

    cancel.onclick = () => {
      modal.remove();
      if (onFailure) onFailure('Payment cancelled');
    };

    inp.onfocus = () => { inp.style.borderColor = '#25d366'; };
    inp.onblur  = () => { inp.style.borderColor = 'rgba(255,255,255,.15)'; };

    btn.onclick = async () => {
      const phone = inp.value.trim();
      if (!phone) { setStatus('Enter your M-Pesa number', '#e53e3e'); return; }
      if (!validatePhone(phone)) { setStatus('Enter a valid Kenyan number e.g. 0712345678', '#e53e3e'); return; }

      btn.disabled = cancel.disabled = true;
      btn.style.opacity = '.6';
      btn.textContent = 'Sending prompt…';
      setStatus('');

      try {
        const checkoutRequestId = await sendSTKPush({ phone, amount, listingId, paymentType, userId });

        // Save phone for next time
        try { localStorage.setItem('mnuc_phone', phone); } catch(_) {}

        // Show waiting UI
        inSec.style.display   = 'none';
        waitSec.style.display = 'block';

        // Poll for confirmation
        const result = await pollForConfirmation(db, checkoutRequestId, {
          onTick: (elapsed) => {
            const rem = Math.max(0, Math.ceil((TIMEOUT_MS - elapsed) / 1000));
            cds.textContent      = rem;
            prg.style.width      = `${(rem / (TIMEOUT_MS / 1000)) * 100}%`;
            prg.style.background = rem < 20 ? '#e53e3e' : '#25d366';
          }
        });

        // Show success
        waitSec.style.display = 'none';
        doneSec.style.display = 'block';
        recEl.textContent = `Receipt: ${result.receipt}`;
        setTimeout(() => {
          modal.remove();
          if (onSuccess) onSuccess(result.receipt);
        }, 2500);

      } catch (err) {
        // Go back to input UI with error
        inSec.style.display   = 'block';
        waitSec.style.display = 'none';
        setStatus(`❌ ${err.message}`, '#e53e3e');
        btn.disabled = cancel.disabled = false;
        btn.style.opacity = '1';
        btn.textContent = 'Try Again';
      }
    };

    // Pre-fill from localStorage
    try {
      const saved = localStorage.getItem('mnuc_phone');
      if (saved) inp.value = saved;
    } catch(_) {}

    setTimeout(() => inp.focus(), 80);
  }

  return { showPaymentModal, validatePhone };
})();

window.MpesaPay = MpesaPay;
