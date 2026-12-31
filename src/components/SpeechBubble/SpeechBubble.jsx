import './SpeechBubble.css';

// Paper speech bubble in the handwritten face. The caller positions it;
// `--speech-tail-at` moves the tail along its edge.
export default function SpeechBubble({ tail = 'bottom', className = '', children }) {
  return (
    <div className={`speech-bubble speech-bubble--${tail} ${className}`.trim()}>
      <div className="speech-bubble__body">{children}</div>
      {tail !== 'none' && (
        <svg className="speech-bubble__tail" viewBox="0 0 26 16" aria-hidden="true" focusable="false">
          <path d="M0 0 C 7 1.5, 10.5 8, 9 16 C 14.5 10, 19.5 3.5, 26 0 Z" className="speech-bubble__tail-fill" />
          <path d="M0.5 0.5 C 7 1.5, 10.5 8, 9 15.5 C 14.5 10, 19.5 3.5, 25.5 0.5" className="speech-bubble__tail-line" />
        </svg>
      )}
    </div>
  );
}
