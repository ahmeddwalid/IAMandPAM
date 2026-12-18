import React from 'react';

type Props = {isAr?: boolean};

/**
 * Hero illustration: one sign-in, end to end. A person sends credentials
 * to the identity provider, the identity provider sends a signed token to
 * the application, and the application lets them in. The loop runs in CSS
 * (see .flow-* in custom.css) and stops under prefers-reduced-motion, where
 * the drawing shows its finished state.
 */
export default function IdentityFlow({isAr = false}: Props) {
  const t = isAr
    ? {
        user: 'المستخدم',
        idp: 'مزوّد الهوية',
        app: 'التطبيق',
        creds: 'بيانات الدخول',
        token: 'رمز موقَّع',
        label:
          'رسم متحرك لعملية تسجيل دخول: المستخدم يرسل بيانات الدخول إلى مزوّد الهوية، ومزوّد الهوية يرسل رمزاً موقَّعاً إلى التطبيق، فيسمح التطبيق بالدخول.',
      }
    : {
        user: 'User',
        idp: 'Identity provider',
        app: 'Application',
        creds: 'credentials',
        token: 'signed token',
        label:
          'Animated sign-in: the user sends credentials to the identity provider, the identity provider sends a signed token to the application, and the application lets the user in.',
      };

  // Always drawn left to right so the arrows match the motion; labels follow the locale.
  return (
    <figure className="flow" aria-label={t.label} role="img" dir="ltr">
      <svg viewBox="0 0 520 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        {/* links */}
        <line className="flow-link" x1="110" y1="88" x2="200" y2="88" />
        <line className="flow-link" x1="320" y1="88" x2="410" y2="88" />
        <text className="flow-caption" x="155" y="72" textAnchor="middle">{t.creds}</text>
        <text className="flow-caption" x="365" y="72" textAnchor="middle">{t.token}</text>

        {/* user */}
        <g className="flow-node">
          <rect x="30" y="48" width="80" height="80" rx="8" />
          <circle className="flow-glyph" cx="70" cy="76" r="11" />
          <path className="flow-glyph" d="M50 112 q20 -22 40 0" />
        </g>
        <text className="flow-label" x="70" y="156" textAnchor="middle">{t.user}</text>

        {/* identity provider: key over a shield */}
        <g className="flow-node flow-node--idp">
          <rect x="200" y="38" width="120" height="100" rx="8" />
          <path className="flow-glyph" d="M260 58 l26 10 v20 c0 18 -12 28 -26 34 c-14 -6 -26 -16 -26 -34 v-20 z" />
          <circle className="flow-glyph" cx="260" cy="84" r="6" />
          <path className="flow-glyph" d="M260 90 v14" />
        </g>
        <text className="flow-label" x="260" y="166" textAnchor="middle">{t.idp}</text>

        {/* application */}
        <g className="flow-node flow-node--app">
          <rect x="410" y="48" width="80" height="80" rx="8" />
          <path className="flow-glyph" d="M426 66 h48 M426 80 h32 M426 94 h40" />
          <circle className="flow-check-ring" cx="474" cy="112" r="12" />
          <path className="flow-check" d="M468 112 l5 5 l9 -10" />
        </g>
        <text className="flow-label" x="450" y="156" textAnchor="middle">{t.app}</text>

        {/* travelling packets */}
        <circle className="flow-packet flow-packet--creds" cx="110" cy="88" r="6" />
        <rect className="flow-packet flow-packet--token" x="314" y="82" width="12" height="12" rx="2" />
      </svg>
    </figure>
  );
}
