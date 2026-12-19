// Pages with a "Listen to this page" recording, keyed by doc id (the same in
// English and Arabic). Files live in static/audio/narration/.
type Entry = {file: string; seconds: number};

const narration: Record<string, Entry> = {
  'start-here': {file: 'start-here', seconds: 192},
  'fundamentals/what-is-iam': {file: 'what-is-iam', seconds: 183},
  'fundamentals/aaa-model': {file: 'aaa-model', seconds: 196},
  'fundamentals/authentication': {file: 'authentication', seconds: 220},
  'fundamentals/authorization': {file: 'authorization', seconds: 213},
  'protocols-iga/ldap': {file: 'ldap', seconds: 202},
  'protocols-iga/kerberos': {file: 'kerberos', seconds: 260},
  'protocols-iga/saml': {file: 'saml', seconds: 206},
  'protocols-iga/oauth2': {file: 'oauth2', seconds: 229},
  'protocols-iga/oidc': {file: 'oidc', seconds: 203},
  'protocols-iga/scim': {file: 'scim', seconds: 186},
  'pam-core/what-is-pam': {file: 'what-is-pam', seconds: 226},
  'pam-core/jit-access': {file: 'jit-access', seconds: 224},
};

export default narration;
