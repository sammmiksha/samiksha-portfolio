import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleAlert, LoaderCircle, Mail, PenLine, Send } from 'lucide-react';
import Girl from '../Character/Girl.jsx';
import { profile } from '../../data/profile.js';
import { useReducedMotion } from '../../hooks/useMediaQuery.js';
import './ContactForm.css';

const TIMEOUT_MS = 15000;
const EMPTY = { name: '', email: '', subject: '', message: '' };
const FIELDS = ['name', 'email', 'subject', 'message'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please tell me your name.';
  if (!v.email.trim()) e.email = 'I need your email address to write back.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address does not look quite right. Is there a typo?';
  if (!v.message.trim()) e.message = 'Your letter is still empty. Write a few words first.';
  else if (v.message.trim().length < 10) e.message = 'A little more, please: at least 10 characters.';
  return e;
}

function mailtoFor(v) {
  const subject = v.subject.trim() || 'Hello from your portfolio';
  const body = `${v.message.trim()}\n\n${v.name.trim()}${v.email.trim() ? `\n${v.email.trim()}` : ''}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Web3Forms puts its note at the top level on some errors and under `body` on others.
const noteFrom = (data) => data?.message ?? data?.body?.message ?? data?.error ?? '';

/**
 * The letter. With a Web3Forms access key it sends directly and only celebrates on a confirmed success.
 * Without one it hands the letter to the visitor's own email app and says so.
 * `onStatusChange(status)` reports 'idle' | 'sending' | 'success' | 'error' | 'handed'.
 * `showGirl` adds a small cheering Girl to the success panel, for layouts where the main one is out of view.
 */
export default function ContactForm({ onStatusChange, showGirl = false }) {
  const id = useId();
  const { endpoint, accessKey } = profile.contact;
  const live = Boolean(accessKey);
  const reduce = useReducedMotion();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState('idle');
  const [failure, setFailure] = useState('');
  const [sentTo, setSentTo] = useState('');
  const fields = useRef({});
  const honey = useRef(null);
  const busy = useRef(false);
  const request = useRef(null);
  const alertRef = useRef(null);
  const refocusName = useRef(false);

  useEffect(() => {
    onStatusChange?.(status);
  }, [status, onStatusChange]);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    if (status === 'error' || status === 'handed') alertRef.current?.focus();
  }, [status]);

  // The panels swap after an exit animation, so focus moves when the new element mounts.
  const focusOnMount = useCallback((el) => el?.focus(), []);
  const keepField = (name, el) => {
    fields.current[name] = el;
    if (el && name === 'name' && refocusName.current) {
      refocusName.current = false;
      el.focus();
    }
  };

  const update = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (tried) setErrors(validate(next));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    setTried(true);
    const found = validate(values);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) {
      fields.current[first]?.focus();
      return;
    }

    if (!live) {
      // No backend configured: open their email app with the letter, keep everything typed.
      window.location.href = mailtoFor(values);
      setStatus('handed');
      return;
    }

    busy.current = true;
    setStatus('sending');
    setFailure('');
    const controller = new AbortController();
    request.current = controller;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, TIMEOUT_MS);

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject: subject ? `Portfolio: ${subject}` : `Portfolio: a letter from ${name}`,
          message: values.message.trim(),
          replyto: email,
          from_name: `${name} via portfolio`,
          botcheck: honey.current?.checked ?? false,
        }),
        signal: controller.signal,
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (res.ok && data?.success === true) {
        setSentTo(name);
        setValues(EMPTY);
        setErrors({});
        setTried(false);
        setStatus('success');
      } else if (noteFrom(data)) {
        setFailure(`The mail service turned the letter away with this note: "${noteFrom(data)}"`);
        setStatus('error');
      } else {
        setFailure(`The mail service had a problem on its side (error ${res.status}).`);
        setStatus('error');
      }
    } catch {
      setFailure(
        timedOut
          ? 'The mail service took too long to answer.'
          : 'I could not reach the mail service. You may be offline, or something on this network is blocking it.',
      );
      setStatus('error');
    } finally {
      clearTimeout(timer);
      busy.current = false;
      request.current = null;
    }
  };

  const writeAnother = () => {
    refocusName.current = true;
    setStatus('idle');
  };

  const sending = status === 'sending';
  const described = (f, extra) => [errors[f] && `${id}-${f}-err`, extra].filter(Boolean).join(' ') || undefined;

  const field = (name, label, props, hint) => (
    <div className={`contact-form__field contact-form__field--${name}${errors[name] ? ' is-invalid' : ''}`}>
      <label className="contact-form__label" htmlFor={`${id}-${name}`}>
        {label}
        {hint && <span className="contact-form__optional"> {hint}</span>}
      </label>
      {props.rows ? (
        <textarea
          {...props}
          id={`${id}-${name}`}
          name={name}
          ref={(el) => keepField(name, el)}
          value={values[name]}
          onChange={update}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={described(name)}
        />
      ) : (
        <input
          {...props}
          id={`${id}-${name}`}
          name={name}
          ref={(el) => keepField(name, el)}
          value={values[name]}
          onChange={update}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={described(name)}
        />
      )}
      {errors[name] && (
        <p className="contact-form__error" id={`${id}-${name}-err`}>
          <CircleAlert size={16} strokeWidth={2.3} aria-hidden="true" />
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div className="contact-form">
      <AnimatePresence mode="wait" initial={false}>
        {status !== 'success' ? (
          <motion.form
            key="form"
            className="contact-form__form"
            noValidate
            onSubmit={submit}
            aria-labelledby={`${id}-title`}
            aria-busy={sending}
            exit={reduce ? { opacity: 0 } : { opacity: 0, rotateX: 72, scaleY: 0.35, y: -30, transition: { duration: 0.55, ease: [0.55, 0, 0.75, 0.3] } }}
            style={{ transformOrigin: '50% 0%' }}
          >
            <h3 id={`${id}-title`} className="contact-form__title">
              <PenLine size={22} strokeWidth={2} aria-hidden="true" />
              Write me a letter
            </h3>
            <fieldset className="contact-form__fields" disabled={sending}>
              <legend className="sr-only">Your letter</legend>
              <div className="contact-form__row">
                {field('name', 'Your name', { type: 'text', autoComplete: 'name', required: true })}
                {field('email', 'Your email', {
                  type: 'email',
                  autoComplete: 'email',
                  inputMode: 'email',
                  spellCheck: false,
                  required: true,
                })}
              </div>
              {field('subject', 'Subject', { type: 'text', autoComplete: 'off' }, '(optional)')}
              {field('message', 'Message', { rows: 6, required: true, autoComplete: 'off' })}
              <div className="contact-form__honey" aria-hidden="true">
                <label htmlFor={`${id}-honey`}>Leave this unticked</label>
                <input ref={honey} id={`${id}-honey`} type="checkbox" name="botcheck" tabIndex={-1} />
              </div>
            </fieldset>

            {status === 'error' && (
              <div className="contact-form__failure" role="alert" tabIndex={-1} ref={alertRef}>
                <p className="contact-form__failure-title">
                  <CircleAlert size={18} strokeWidth={2.3} aria-hidden="true" />
                  Your letter could not be sent.
                </p>
                <p>
                  {failure} Everything you wrote is still here, so you can try again, or send it from your own
                  email app instead.
                </p>
                <a className="btn btn--paper btn--small contact-form__mailto" href={mailtoFor(values)}>
                  <Mail size={18} strokeWidth={2.2} aria-hidden="true" />
                  Email it to me instead
                </a>
              </div>
            )}

            {status === 'handed' && (
              <div className="contact-form__handed" role="status" tabIndex={-1} ref={alertRef}>
                <p className="contact-form__handed-title">
                  <Mail size={18} strokeWidth={2.2} aria-hidden="true" />
                  Your letter is waiting in your email app.
                </p>
                <p>
                  It is not sent yet: press send there to post it. Your words are still here too. If nothing opened,
                  write to <a href={`mailto:${profile.email}`}>{profile.email}</a> or try again.
                </p>
                <a className="btn btn--paper btn--small contact-form__mailto" href={mailtoFor(values)}>
                  <Mail size={18} strokeWidth={2.2} aria-hidden="true" />
                  Open it again
                </a>
              </div>
            )}

            <div className="contact-form__actions">
              <button type="submit" className="btn btn--primary contact-form__send" disabled={sending}>
                {sending ? (
                  <LoaderCircle className="contact-form__spin" size={19} strokeWidth={2.4} aria-hidden="true" />
                ) : live ? (
                  <Send size={18} strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Mail size={18} strokeWidth={2.2} aria-hidden="true" />
                )}
                {!live
                  ? 'Open in my email app'
                  : sending
                    ? 'Sending your letter'
                    : status === 'error'
                      ? 'Try sending again'
                      : 'Send letter'}
              </button>
              {live ? (
                <p className="contact-form__status" role="status">
                  {sending ? 'Posting your letter, one moment.' : ''}
                </p>
              ) : (
                <p className="contact-form__status">
                  This opens your own email app with the letter filled in, ready for you to send.
                </p>
              )}
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="sent"
            className="contact-form__sent"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form__sent-art">
              {showGirl && (
                <div className="contact-form__girl" aria-hidden="true">
                  <Girl state="cheer" />
                </div>
              )}
              <svg className="contact-form__envelope" viewBox="0 0 200 140" aria-hidden="true" focusable="false">
                <path className="contact-form__trail" d="M8 120 C 40 100, 30 70, 62 66" pathLength="1" />
                <g className="contact-form__flight">
                  <rect className="contact-form__env-back" x="60" y="34" width="124" height="84" rx="8" />
                  <path className="contact-form__env-fold" d="M60 114 L122 74 L184 114" />
                  <path className="contact-form__env-flap" d="M62 38 L122 84 L182 38 Z" />
                  <path
                    className="contact-form__env-seal"
                    d="M122 72 c-3 -6 -12 -5 -12 2 c0 5 6 8 12 13 c6 -5 12 -8 12 -13 c0 -7 -9 -8 -12 -2 z"
                  />
                </g>
              </svg>
            </div>
            <h3 className="contact-form__sent-title" tabIndex={-1} ref={focusOnMount}>
              Your letter is on its way
            </h3>
            <p className="contact-form__sent-text">
              Thank you{sentTo ? `, ${sentTo}` : ''}. It has arrived safely in my inbox.
            </p>
            <button type="button" className="btn btn--paper" onClick={writeAnother}>
              <PenLine size={18} strokeWidth={2.2} aria-hidden="true" />
              Write another letter
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
