import React, {useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Text = {en: string; ar: string};

interface Step {
  title: Text;
  link: string;
  duration: Text;
  focus: Text;
}

interface Track {
  id: string;
  name: Text;
  roles: Text;
  pace: Text;
  description: Text;
  steps: Step[];
}

const TRACKS: Track[] = [
  {
    id: 'cloud_devsecops',
    name: {en: 'Cloud IAM and DevSecOps', ar: 'هوية السحابة و DevSecOps'},
    roles: {
      en: 'Cloud Security Engineer, DevSecOps Engineer, Platform Security Specialist',
      ar: 'مهندس أمن السحابة، مهندس DevSecOps، أخصائي أمن المنصات',
    },
    pace: {en: '4 to 6 weeks', ar: 'من 4 إلى 6 أسابيع'},
    description: {
      en: 'Federated cloud identity, short-lived tokens, workload identity between machines, and secrets handled without standing privileges.',
      ar: 'الهوية السحابية الموحدة، والرموز قصيرة العمر، وهوية الأنظمة فيما بينها، وإدارة الأسرار دون صلاحيات دائمة.',
    },
    steps: [
      {
        title: {en: 'OAuth 2.0 and OIDC', ar: 'OAuth 2.0 و OIDC'},
        link: '/docs/protocols-iga/oauth2/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Authorization code with PKCE, token validation, client credentials',
          ar: 'رمز التفويض مع PKCE، والتحقق من الرموز، وبيانات اعتماد العميل',
        },
      },
      {
        title: {en: 'Cloud IAM and multi-cloud federation', ar: 'هوية السحابة والربط بين أكثر من سحابة'},
        link: '/docs/vendors/cloud-iam/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'AWS IAM Identity Center, GCP workforce pools, Azure managed identities',
          ar: 'AWS IAM Identity Center، ومجموعات القوى العاملة في GCP، والهويات المُدارة في Azure',
        },
      },
      {
        title: {en: 'Workload and machine identities', ar: 'هويات الأنظمة والآلات'},
        link: '/docs/fundamentals/workload-machine-identities/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'SPIFFE and SPIRE, Kubernetes service account tokens, mTLS',
          ar: 'SPIFFE و SPIRE، ورموز حسابات الخدمة في Kubernetes، و mTLS',
        },
      },
      {
        title: {en: 'Lab: secrets management with Vault', ar: 'مختبر: إدارة الأسرار باستخدام Vault'},
        link: '/docs/labs/secrets-vault/',
        duration: {en: '3 days', ar: '3 أيام'},
        focus: {
          en: 'AppRole sign-in, dynamic PostgreSQL credentials that expire',
          ar: 'تسجيل الدخول عبر AppRole، وبيانات اعتماد PostgreSQL مؤقتة تنتهي صلاحيتها',
        },
      },
      {
        title: {en: 'Lab: CI/CD workload identity', ar: 'مختبر: هوية خطوط CI/CD'},
        link: '/docs/labs/devops-identity/',
        duration: {en: '3 days', ar: '3 أيام'},
        focus: {
          en: 'GitHub Actions OIDC federation into AWS with no static keys',
          ar: 'ربط GitHub Actions بـ AWS عبر OIDC دون مفاتيح ثابتة',
        },
      },
      {
        title: {en: 'Cloud identity interview questions', ar: 'أسئلة مقابلات هوية السحابة'},
        link: '/docs/interviews/cloud-questions/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Service principals and managed identities, permission boundaries, Conditional Access',
          ar: 'كيانات الخدمة والهويات المُدارة، وحدود الصلاحيات، والوصول المشروط',
        },
      },
    ],
  },
  {
    id: 'pam_specialist',
    name: {en: 'Enterprise PAM', ar: 'إدارة الوصول المميّز في المؤسسات'},
    roles: {
      en: 'PAM Engineer, CyberArk Administrator, Privileged Access Architect',
      ar: 'مهندس PAM، مسؤول CyberArk، مصمم أنظمة الوصول المميّز',
    },
    pace: {en: '5 to 7 weeks', ar: 'من 5 إلى 7 أسابيع'},
    description: {
      en: 'The full PAM lifecycle: credential vaulting, isolated sessions, credential injection, just-in-time access, and zero standing privilege.',
      ar: 'دورة PAM كاملة: خزن بيانات الاعتماد، وعزل الجلسات، وحقن بيانات الاعتماد، والوصول في الوقت المناسب، وإلغاء الصلاحيات الدائمة.',
    },
    steps: [
      {
        title: {en: 'Privileged access fundamentals', ar: 'أساسيات الوصول المميّز'},
        link: '/docs/pam-core/what-is-pam/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'The capability test, removing standing privilege, vault versus session management',
          ar: 'اختبار القدرة، وإزالة الصلاحيات الدائمة، والفرق بين الخزنة وإدارة الجلسات',
        },
      },
      {
        title: {en: 'Complete PAM architecture', ar: 'البنية الكاملة لـ PAM'},
        link: '/docs/pam-core/pam-architecture/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Session broker, password rotation engine, target isolation, SIEM, high availability',
          ar: 'وسيط الجلسات، ومحرك تدوير كلمات المرور، وعزل الأنظمة المستهدفة، وربط SIEM، والتوافر العالي',
        },
      },
      {
        title: {en: 'Identity attacks and defenses', ar: 'هجمات الهوية وطرق الدفاع'},
        link: '/docs/pam-core/attack-defense/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Kerberoasting, DCSync, pass-the-hash, token theft, and how each is detected',
          ar: 'Kerberoasting و DCSync و Pass-the-Hash وسرقة الرموز، وكيفية اكتشاف كل منها',
        },
      },
      {
        title: {en: 'Vendor architectures: CyberArk, Delinea, BeyondTrust', ar: 'بنى الموردين: CyberArk و Delinea و BeyondTrust'},
        link: '/docs/vendors/cyberark/',
        duration: {en: '1 to 2 weeks', ar: 'من أسبوع إلى أسبوعين'},
        focus: {
          en: 'Component layouts, distributed engines, cloud connector zones',
          ar: 'توزيع المكونات، والمحركات الموزعة، ومناطق الربط السحابي',
        },
      },
      {
        title: {en: 'Playbook: privileged account compromise', ar: 'دليل الاستجابة: اختراق حساب مميّز'},
        link: '/docs/scenarios/incident-compromised-privileged-account/',
        duration: {en: '3 days', ar: '3 أيام'},
        focus: {
          en: 'Triage order, emergency credential rotation, limiting the damage',
          ar: 'ترتيب الفرز، والتدوير الطارئ لبيانات الاعتماد، والحد من نطاق الضرر',
        },
      },
      {
        title: {en: 'Lab: hands-on PAM deployment', ar: 'مختبر: تطبيق عملي لـ PAM'},
        link: '/docs/labs/pam-trial/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Vaulting, brokered RDP and SSH, automatic rotation, reviewing recordings',
          ar: 'الخزن، وجلسات RDP و SSH عبر وسيط، والتدوير التلقائي، ومراجعة التسجيلات',
        },
      },
    ],
  },
  {
    id: 'architect_iga',
    name: {en: 'IAM architecture and governance', ar: 'تصميم IAM والحوكمة'},
    roles: {
      en: 'Identity Architect, IGA Lead, IAM Program Manager, Security Director',
      ar: 'مصمم أنظمة الهوية، قائد IGA، مدير برنامج IAM، مدير الأمن',
    },
    pace: {en: '6 to 8 weeks', ar: 'من 6 إلى 8 أسابيع'},
    description: {
      en: 'Identity strategy for a whole organization: joiner, mover and leaver pipelines, compliance mapping, segregation of duties, and program metrics.',
      ar: 'استراتيجية الهوية على مستوى المؤسسة: مسارات الانضمام والانتقال والمغادرة، وربط متطلبات الامتثال، وفصل المهام، ومقاييس البرنامج.',
    },
    steps: [
      {
        title: {en: 'Identity lifecycle: joiner, mover, leaver', ar: 'دورة حياة الهوية: الانضمام والانتقال والمغادرة'},
        link: '/docs/fundamentals/identity-lifecycle/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'State changes, HR-driven triggers, preventing orphan accounts',
          ar: 'تغيّر الحالات، والمحفزات القادمة من الموارد البشرية، ومنع الحسابات اليتيمة',
        },
      },
      {
        title: {en: 'IGA and segregation of duties', ar: 'حوكمة الهوية وفصل المهام'},
        link: '/docs/protocols-iga/iga/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Access reviews, role mining, toxic combinations',
          ar: 'مراجعات الوصول، واستخلاص الأدوار، والتركيبات الخطرة من الصلاحيات',
        },
      },
      {
        title: {en: 'SCIM 2.0 provisioning', ar: 'التزويد عبر SCIM 2.0'},
        link: '/docs/protocols-iga/scim/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'Schema extensions, PATCH operations, bulk sync, idempotency',
          ar: 'توسيع المخطط، وعمليات PATCH، والمزامنة الجماعية، وتكرار الطلب دون أثر جانبي',
        },
      },
      {
        title: {en: 'Compliance mapping', ar: 'ربط متطلبات الامتثال'},
        link: '/docs/reference/compliance-mapping/',
        duration: {en: '1 week', ar: 'أسبوع'},
        focus: {
          en: 'SOX 404, PCI DSS 4.0, ISO 27001:2022, NIST CSF 2.0 controls',
          ar: 'ضوابط SOX 404 و PCI DSS 4.0 و ISO 27001:2022 و NIST CSF 2.0',
        },
      },
      {
        title: {en: 'Measuring an IAM program', ar: 'قياس برنامج IAM'},
        link: '/docs/pam-core/iam-metrics/',
        duration: {en: '3 days', ar: '3 أيام'},
        focus: {
          en: 'Clear definitions, drift metrics, coverage formulas with no invented benchmarks',
          ar: 'تعريفات واضحة، ومقاييس الانحراف، وصيغ التغطية دون أرقام مرجعية مختلقة',
        },
      },
      {
        title: {en: 'Architecture interview questions', ar: 'أسئلة مقابلات التصميم'},
        link: '/docs/interviews/architecture-questions/',
        duration: {en: '1 to 2 weeks', ar: 'من أسبوع إلى أسبوعين'},
        focus: {
          en: 'Migration design, hybrid directory layouts, break-glass accounts',
          ar: 'تصميم الترحيل، وتوزيع الأدلة الهجينة، وحسابات الطوارئ',
        },
      },
    ],
  },
];

export default function LearningTrack() {
  const {i18n} = useDocusaurusContext();
  const lang: keyof Text = i18n.currentLocale === 'ar' ? 'ar' : 'en';
  const [activeId, setActiveId] = useState<string>(TRACKS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const track = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];

  const ui =
    lang === 'ar'
      ? {
          eyebrow: 'مسارات حسب الدور',
          heading: 'اختر الدور الذي تستهدفه',
          lede: 'كل مسار يرتب الصفحات والمختبرات وأسئلة المقابلات لدور واحد، بحيث تبني كل خطوة على ما قبلها.',
          roles: 'الوظائف المستهدفة',
          pace: 'المدة',
          tablist: 'المسارات',
        }
      : {
          eyebrow: 'Role tracks',
          heading: 'Pick the role you are working toward',
          lede: 'Each track orders the pages, labs, and interview questions for one role, so every step builds on the one before it.',
          roles: 'Target roles',
          pace: 'Pace',
          tablist: 'Tracks',
        };

  // Arrow keys move between tabs, as the WAI-ARIA tabs pattern expects.
  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const forward = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    let next = -1;
    if (e.key === forward) next = (index + 1) % TRACKS.length;
    if (e.key === back) next = (index - 1 + TRACKS.length) % TRACKS.length;
    if (next >= 0) {
      e.preventDefault();
      setActiveId(TRACKS[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="tracks">
      <div className="tracks__eyebrow">{ui.eyebrow}</div>
      <h2 className="tracks__heading" id="tracks-heading">
        {ui.heading}
      </h2>
      <p className="tracks__lede">{ui.lede}</p>

      <div className="tracks__tabs" role="tablist" aria-label={ui.tablist}>
        {TRACKS.map((t, i) => {
          const active = t.id === activeId;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`track-tab-${t.id}`}
              aria-selected={active}
              aria-controls="track-panel"
              tabIndex={active ? 0 : -1}
              className={`tracks__tab${active ? ' is-active' : ''}`}
              onClick={() => setActiveId(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.name[lang]}
            </button>
          );
        })}
      </div>

      {/* The key remounts the panel on every switch, which replays the entrance animation. */}
      <div
        key={track.id}
        className="tracks__panel"
        role="tabpanel"
        id="track-panel"
        aria-labelledby={`track-tab-${track.id}`}
      >
        <div className="tracks__summary">
          <p className="tracks__desc">{track.description[lang]}</p>
          <dl className="tracks__facts">
            <div>
              <dt>{ui.roles}</dt>
              <dd>{track.roles[lang]}</dd>
            </div>
            <div>
              <dt>{ui.pace}</dt>
              <dd>{track.pace[lang]}</dd>
            </div>
          </dl>
        </div>
        <ol className="tracks__steps">
          {track.steps.map((step, i) => (
            <li key={step.link} className="tracks__step" style={{'--i': i} as React.CSSProperties}>
              <span className="tracks__num" aria-hidden="true">
                {i + 1}
              </span>
              <div className="tracks__body">
                <Link className="tracks__link" to={step.link}>
                  {step.title[lang]}
                </Link>
                <span className="tracks__time">{step.duration[lang]}</span>
                <p className="tracks__focus">{step.focus[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
