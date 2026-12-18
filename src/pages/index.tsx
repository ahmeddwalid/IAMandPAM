import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Drawio from '../components/Drawio';
import LearningTrack from '../components/LearningTrack';
import IdentityFlow from '../components/IdentityFlow';
import topicMap from '!!raw-loader!../../static/diagrams/topic-map.drawio';

type Stage = {to: string; title: string; time: string; what: string; action: string};

const stages: Stage[] = [
  {
    to: '/docs/fundamentals/',
    title: 'Learn the basics',
    time: '6 to 8 evenings',
    what: 'Identity, authentication, authorization, least privilege, and how an account moves from joiner to leaver.',
    action: 'Open IAM Fundamentals',
  },
  {
    to: '/docs/protocols-iga/',
    title: 'Learn the protocols',
    time: '3 to 4 weeks',
    what: 'SAML, OAuth 2.0, OIDC, SCIM, and Kerberos: how a sign-in actually travels between systems.',
    action: 'Open Identity Protocols',
  },
  {
    to: '/docs/pam-core/',
    title: 'Protect admin access',
    time: '2 to 3 weeks',
    what: 'Vaulting, session recording, and just-in-time access for the accounts that can change everything else.',
    action: 'Open PAM Core',
  },
  {
    to: '/docs/labs/',
    title: 'Build it in a lab',
    time: 'Alongside stages 1 to 3',
    what: 'Free home labs with Active Directory, Keycloak, SCIM, and Vault, so you have work to show.',
    action: 'Open the labs',
  },
  {
    to: '/docs/interviews/',
    title: 'Get interview ready',
    time: 'The last 2 to 4 weeks',
    what: 'Question banks with folded answers to test yourself, then the certification and career pages.',
    action: 'Open the question banks',
  },
];

const stagesAr: Stage[] = [
  {
    to: '/docs/fundamentals/',
    title: 'تعلّم الأساسيات',
    time: 'من 6 إلى 8 أمسيات',
    what: 'الهوية والمصادقة والتفويض ومبدأ الامتياز الأقل، وكيف ينتقل الحساب من الانضمام إلى المغادرة.',
    action: 'افتح أساسيات IAM',
  },
  {
    to: '/docs/protocols-iga/',
    title: 'تعلّم البروتوكولات',
    time: 'من 3 إلى 4 أسابيع',
    what: 'SAML و OAuth 2.0 و OIDC و SCIM و Kerberos: كيف ينتقل تسجيل الدخول فعلياً بين الأنظمة.',
    action: 'افتح قسم البروتوكولات',
  },
  {
    to: '/docs/pam-core/',
    title: 'احمِ صلاحيات المسؤولين',
    time: 'من 2 إلى 3 أسابيع',
    what: 'خزن بيانات الاعتماد وتسجيل الجلسات والوصول في الوقت المناسب للحسابات التي تتحكم في كل شيء آخر.',
    action: 'افتح قسم PAM',
  },
  {
    to: '/docs/labs/',
    title: 'طبّق في مختبر',
    time: 'بالتوازي مع المراحل 1 إلى 3',
    what: 'مختبرات منزلية مجانية تضم Active Directory و Keycloak و SCIM و Vault، لتملك عملاً تعرضه.',
    action: 'افتح المختبرات',
  },
  {
    to: '/docs/interviews/',
    title: 'استعد للمقابلات',
    time: 'آخر 2 إلى 4 أسابيع',
    what: 'بنوك أسئلة بإجابات مطوية لتختبر نفسك، ثم صفحات الشهادات والمسار المهني.',
    action: 'افتح بنوك الأسئلة',
  },
];

const sections = [
  {to: '/docs/fundamentals/', title: 'IAM Fundamentals', desc: 'The AAA model, the identity lifecycle, authentication and authorization.'},
  {to: '/docs/protocols-iga/', title: 'Identity Protocols & IGA', desc: 'LDAP, SAML, OAuth, OIDC, SCIM, and governance.'},
  {to: '/docs/pam-core/', title: 'PAM Core', desc: 'Vaulting, sessions, just-in-time access, PAM architecture.'},
  {to: '/docs/vendors/', title: 'Vendor Landscape', desc: 'CyberArk, Delinea, BeyondTrust, Microsoft, cloud IAM.'},
  {to: '/docs/scenarios/', title: 'Scenarios & Troubleshooting', desc: 'Workflows, failure modes, and incident playbooks.'},
  {to: '/docs/labs/', title: 'Hands-On Labs', desc: 'Active Directory, Keycloak, cloud IAM, and Vault on free tools.'},
  {to: '/docs/interviews/', title: 'Interview Preparation', desc: 'Conceptual, protocol, scenario, and architecture questions.'},
  {to: '/docs/careers/', title: 'Certifications & Career', desc: 'Verified exam facts and the IAM and PAM career tracks.'},
];

const sectionsAr = [
  {to: '/docs/fundamentals/', title: 'أساسيات إدارة الهوية والوصول', desc: 'نموذج AAA ودورة حياة الهوية والمصادقة والتفويض.'},
  {to: '/docs/protocols-iga/', title: 'بروتوكولات الهوية وحوكمتها', desc: 'LDAP و SAML و OAuth و OIDC و SCIM والحوكمة.'},
  {to: '/docs/pam-core/', title: 'إدارة الوصول المميّز', desc: 'الخزن والجلسات والوصول في الوقت المناسب وبنية PAM.'},
  {to: '/docs/vendors/', title: 'منظومة الموردين', desc: 'CyberArk و Delinea و BeyondTrust و Microsoft وهوية السحابة.'},
  {to: '/docs/scenarios/', title: 'السيناريوهات واستكشاف الأخطاء', desc: 'إجراءات العمل وأنماط الأعطال وأدلة الاستجابة للحوادث.'},
  {to: '/docs/labs/', title: 'المختبرات العملية', desc: 'Active Directory و Keycloak وهوية السحابة و Vault بأدوات مجانية.'},
  {to: '/docs/interviews/', title: 'التحضير للمقابلات', desc: 'أسئلة مفاهيمية وبروتوكولية وسيناريوهات وأسئلة تصميم.'},
  {to: '/docs/careers/', title: 'الشهادات والمسار المهني', desc: 'معلومات موثقة عن الاختبارات ومساري IAM و PAM.'},
];

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const isAr = i18n.currentLocale === 'ar';
  const currentStages = isAr ? stagesAr : stages;
  const currentSections = isAr ? sectionsAr : sections;

  return (
    <Layout
      title={isAr ? 'الرئيسية' : 'Home'}
      description={
        isAr
          ? 'مرجع عملي في إدارة الهوية والوصول (IAM) وإدارة الوصول المميّز (PAM)، مع مسار تعلّم ومختبرات وأسئلة مقابلات.'
          : 'A practical reference on identity and access management and privileged access management, with a learning path, labs, and interview questions.'
      }
    >
      <main className="home">
        <header className="home-hero">
          <div className="home-hero__text">
            <p className="home-hero__eyebrow anim-rise" style={{'--d': 0} as React.CSSProperties}>
              {isAr ? 'إدارة الهوية والوصول، بشرح عملي' : 'Identity and access management, explained for practice'}
            </p>
            <h1 className="home-hero__title anim-rise" style={{'--d': 1} as React.CSSProperties}>
              {isAr ? 'مرجع IAM و PAM' : 'IAM & PAM Reference'}
            </h1>
            <p className="home-hero__lede anim-rise" style={{'--d': 2} as React.CSSProperties}>
              {isAr
                ? 'كيف يسجّل الناس دخولهم، وكيف تُمنح الصلاحيات وتُسحب، وكيف تُحمى حسابات المسؤولين. ابدأ من المرحلة الأولى أدناه، أو اختر مساراً حسب الدور الذي تستهدفه.'
                : 'How people sign in, how access is granted and taken away, and how admin accounts are protected. Start at stage one below, or pick a track for the role you want.'}
            </p>
            <div className="home-hero__actions anim-rise" style={{'--d': 3} as React.CSSProperties}>
              <Link className="home-btn home-btn--primary" to="/docs/start-here/">
                {isAr ? 'اقرأ دليل البداية' : 'Read the Start here guide'}
              </Link>
              <Link className="home-btn home-btn--quiet" to="/docs/labs/">
                {isAr ? 'اذهب مباشرة إلى المختبرات' : 'Go straight to the labs'}
              </Link>
            </div>
          </div>
          <div className="home-hero__art anim-fade" style={{'--d': 2} as React.CSSProperties}>
            <IdentityFlow isAr={isAr} />
          </div>
        </header>

        <section className="home-block" aria-labelledby="start-heading">
          <div className="home-block__head">
            <h2 id="start-heading" className="home-block__title">
              {isAr ? 'ابدأ من هنا: خمس مراحل' : 'Start here: five stages'}
            </h2>
            <p className="home-block__lede">
              {isAr
                ? 'كل مرحلة تبني على ما قبلها. المدد تقديرية لدراسة مسائية جزئية، وليست أرقاماً من استطلاع.'
                : 'Each stage builds on the one before it. Times are rough estimates for part-time evening study, not survey data.'}
            </p>
          </div>
          <ol className="stages">
            {currentStages.map((stage, i) => (
              <li key={stage.to} className="stage" style={{'--i': i} as React.CSSProperties}>
                <Link className="stage__card" to={stage.to}>
                  <span className="stage__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="stage__time">{stage.time}</span>
                  <h3 className="stage__title">{stage.title}</h3>
                  <p className="stage__what">{stage.what}</p>
                  <span className="stage__action">{stage.action}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="home-block home-block--narrow" aria-labelledby="tracks-heading">
          <LearningTrack />
        </section>

        <section className="home-block home-block--split" aria-labelledby="map-heading">
          <div className="home-block__head">
            <h2 id="map-heading" className="home-block__title">
              {isAr ? 'كيف ترتبط الأقسام ببعضها' : 'How the sections fit together'}
            </h2>
            <p className="home-block__lede">
              {isAr
                ? 'الأساسيات تغذي كل شيء، والبروتوكولات و PAM هما المحرك، والمختبرات والسيناريوهات تحول ذلك إلى إجابات يمكنك الدفاع عنها في المقابلة.'
                : 'The fundamentals feed everything, the protocols and PAM sections do the heavy lifting, and the labs and scenarios turn that into answers you can defend in an interview.'}
            </p>
          </div>
          <div className="home-figure">
            <Drawio content={topicMap} />
            <p className="diagram-caption">
              {isAr ? 'خارطة موضوعات الموقع. تحميل المخطط أو تعديله: ' : 'The site topic map. Download or edit this diagram: '}
              <a href="/diagrams/topic-map.drawio">topic-map.drawio</a>.
            </p>
          </div>
        </section>

        <section className="home-block home-block--split" aria-labelledby="video-heading">
          <div className="home-block__head">
            <h2 id="video-heading" className="home-block__title">
              {isAr ? 'الفكرة كاملة في دقيقتين' : 'The whole idea in two minutes'}
            </h2>
            <p className="home-block__lede">
              {isAr
                ? 'شرح مرئي مختصر مبني على مخططات الموقع نفسها.'
                : 'A short narrated walkthrough, animated from the same diagrams the site uses.'}
            </p>
            <Link className="home-arrow-link" to="/docs/videos/">
              {isAr ? 'شاهد السلسلة كاملة (عشر حلقات)' : 'Watch all ten episodes'}
            </Link>
          </div>
          <video className="video-embed home-video" controls preload="none" poster="/videos/part1-poster.png">
            <source src="/videos/part1-what-is-iam-pam.mp4" type="video/mp4" />
          </video>
        </section>

        <section className="home-block" aria-labelledby="sections-heading">
          <div className="home-block__head">
            <h2 id="sections-heading" className="home-block__title">
              {isAr ? 'كل الأقسام' : 'Every section'}
            </h2>
          </div>
          <nav className="home-index" aria-label={isAr ? 'أقسام الموقع' : 'Site sections'}>
            {currentSections.map((section) => (
              <Link className="home-index__item" to={section.to} key={section.to}>
                <span className="home-index__title">{section.title}</span>
                <span className="home-index__desc">{section.desc}</span>
              </Link>
            ))}
          </nav>
        </section>
      </main>
    </Layout>
  );
}
