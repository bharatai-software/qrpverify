'use client';

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';

type Notice = { kind: 'error' | 'success' | 'warning'; title: string; description: string };
type Verification = { name: string; masked: string; date: string; emailSent: boolean };
type ApiResult = { status?: string; name?: string; masked?: string; date?: string; email_sent?: boolean };

const VERIFY_URL = process.env.NEXT_PUBLIC_VERIFY_URL || 'https://cvvvwuxycxeesklhnmxd.supabase.co/functions/v1/verify-product';

const usedNotice: Notice = {
  kind: 'error',
  title: 'PRODUCT CODE ALREADY USED',
  description: 'This product code has already been verified. If you believe this is an error, please contact our customer support team.',
};
const invalidNotice: Notice = {
  kind: 'error',
  title: 'INVALID PRODUCT CODE',
  description: 'We could not find this security code in our database. Please check the code and try again.',
};
const serverNotice: Notice = {
  kind: 'warning',
  title: 'SERVER ERROR',
  description: 'Our verification service is temporarily unavailable. Please try again in a moment.',
};
const connectionNotice: Notice = {
  kind: 'warning',
  title: 'CONNECTION ERROR',
  description: 'We could not connect to the verification service. Check your internet connection and try again.',
};
const rateNotice: Notice = {
  kind: 'warning',
  title: 'TOO MANY ATTEMPTS',
  description: 'Please wait a few minutes before trying again.',
};

async function postVerification(payload: Record<string, string>): Promise<{ httpStatus: number; data: ApiResult }> {
  const response = await fetch(VERIFY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  let data: ApiResult = {};
  try {
    data = (await response.json()) as ApiResult;
  } catch {
    data = {};
  }
  return { httpStatus: response.status, data };
}

export default function VerifyCard() {
  const [code, setCode] = useState('');
  const [checkedCode, setCheckedCode] = useState('');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState<Verification | null>(null);
  const lock = useRef(false);

  async function checkCode() {
    if (lock.current || busy) return;
    setNotice(null);
    setCheckedCode('');
    if (!/^\d{13}$/.test(code)) {
      setNotice({ kind: 'warning', title: 'ENTER 13 DIGITS', description: 'Please enter the complete 13-digit security code printed beneath the scratch panel.' });
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      const { httpStatus, data } = await postVerification({ action: 'check', code });
      if (httpStatus === 429) setNotice(rateNotice);
      else if (httpStatus >= 500 || data.status === 'error' || !data.status) setNotice(serverNotice);
      else if (data.status === 'valid') {
        setCheckedCode(code);
        setNotice({ kind: 'success', title: 'CODE VERIFIED SUCCESSFULLY!', description: 'Your product code is valid. Please provide your details to complete product authentication.' });
      } else if (data.status === 'used') setNotice(usedNotice);
      else if (data.status === 'invalid') setNotice(invalidNotice);
      else setNotice(serverNotice);
    } catch {
      setNotice(connectionNotice);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  async function completeVerification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || busy) return;
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName) {
      setNotice({ kind: 'warning', title: 'NAME REQUIRED', description: 'Please enter your full name to continue.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setNotice({ kind: 'warning', title: 'INVALID EMAIL ADDRESS', description: 'Please enter a valid email address.' });
      return;
    }
    if (!consent) {
      setNotice({ kind: 'warning', title: 'CONFIRMATION REQUIRED', description: 'Please confirm that your details are correct.' });
      return;
    }
    lock.current = true;
    setBusy(true);
    setNotice(null);
    try {
      const { httpStatus, data } = await postVerification({ action: 'complete', code: checkedCode, name: cleanName, email: cleanEmail });
      if (httpStatus === 429) setNotice(rateNotice);
      else if (httpStatus >= 500 || data.status === 'error' || !data.status) setNotice(serverNotice);
      else if (data.status === 'verified') {
        setResult({ name: data.name || cleanName, masked: data.masked || '—', date: data.date || '—', emailSent: data.email_sent === true });
        setNotice(null);
      } else if (data.status === 'used') {
        setCheckedCode('');
        setNotice(usedNotice);
      } else if (data.status === 'invalid') {
        setCheckedCode('');
        setNotice(invalidNotice);
      } else setNotice(serverNotice);
    } catch {
      setNotice(connectionNotice);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function resetAll() {
    setCode(''); setCheckedCode(''); setNotice(null); setName(''); setEmail(''); setConsent(false); setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="verify-card" id="verify">
      {!result ? (
        <>
          <div className="card-kicker"><span className="kicker-dot" /> SECURE PRODUCT CHECK</div>
          <h2>CHECK YOUR <span className="gradient-text">PRODUCT AUTHENTICITY</span></h2>
          <p className="card-intro">Enter the unique 13-digit security code printed beneath the scratch panel on your product packaging.</p>
          <label htmlFor="product-code">Step 1: Enter product code</label>
          <div className="code-field-wrap">
            <input
              id="product-code" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={13}
              autoComplete="off" placeholder="Enter your 13-digit security code" value={code}
              onChange={(event) => {
                setCode(event.target.value.replace(/\D/g, '').slice(0, 13));
                if (checkedCode) setCheckedCode('');
                setNotice(null);
              }}
              aria-describedby="code-help"
            />
            <span className="code-count">{code.length}/13</span>
          </div>
          <p className="input-hint" id="code-help">13-digit code · Numbers only</p>
          <button className="button button-primary button-full" type="button" onClick={checkCode} disabled={busy}>
            {busy && !checkedCode ? <><span className="spinner" /> CHECKING CODE...</> : <>VERIFY CODE <span aria-hidden="true">↗</span></>}
          </button>
          {notice && <div className={`notice notice-${notice.kind}`} role="status" aria-live="polite"><strong>{notice.title}</strong><span>{notice.description}</span></div>}
          {checkedCode && (
            <form className="details-form" onSubmit={completeVerification}>
              <div className="form-divider"><span /> <b>STEP 2 · CUSTOMER DETAILS</b> <span /></div>
              <h3>COMPLETE YOUR PRODUCT VERIFICATION</h3>
              <label htmlFor="customer-name">Full name <em>*</em></label>
              <input id="customer-name" type="text" maxLength={100} autoComplete="name" placeholder="Enter your full name" value={name} onChange={(event) => setName(event.target.value)} required />
              <label htmlFor="customer-email">Email address <em>*</em></label>
              <input id="customer-email" type="email" maxLength={150} autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <label className="consent-row" htmlFor="consent">
                <input id="consent" type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
                <span>I confirm that the information provided is correct and agree to receive product verification confirmation by email.</span>
              </label>
              <button className="button button-primary button-full" type="submit" disabled={busy}>
                {busy ? <><span className="spinner" /> COMPLETING...</> : <>COMPLETE VERIFICATION <span aria-hidden="true">✓</span></>}
              </button>
              {notice && <div className={`notice notice-${notice.kind}`} role="status" aria-live="polite"><strong>{notice.title}</strong><span>{notice.description}</span></div>}
            </form>
          )}
          <div className="secure-note"><span aria-hidden="true">♢</span> Your product code is checked securely.</div>
        </>
      ) : (
        <div className="success-panel" role="status" aria-live="polite">
          <svg className="success-check" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" /><path d="M28 51l15 15 30-33" /></svg>
          <div className="success-pill"><span /> AUTHENTICATION COMPLETE</div>
          <h2>CONGRATULATIONS! <span className="success-gradient">YOUR PRODUCT IS VERIFIED.</span></h2>
          <p className="success-copy">Thank you for purchasing from <b>INDIAN ORIGINAL IMPORTER!</b> We are delighted to have you as our customer. Your product verification has been successfully completed. Thank you for trusting us and choosing authentic products. <b>Stay safe. Stay authentic!</b></p>
          <div className="verification-details">
            <div><span>Customer</span><b>{result.name}</b></div>
            <div><span>Status</span><b className="verified-label">✓ VERIFIED</b></div>
            <div><span>Verification date</span><b>{result.date}</b></div>
            <div><span>Security code</span><b className="masked-code">{result.masked}</b></div>
          </div>
          {!result.emailSent && <p className="email-note">Your product is verified. The confirmation email could not be sent right now.</p>}
          {result.emailSent && <p className="email-sent">✉ Verification confirmation sent to your email.</p>}
          <button className="button button-primary button-full" onClick={resetAll}>BACK TO HOME <span aria-hidden="true">↑</span></button>
        </div>
      )}
    </div>
  );
}
