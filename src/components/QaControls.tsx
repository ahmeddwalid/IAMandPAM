import React, {useCallback} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Props = {total?: string | number};

/**
 * The bar above a folded question bank. Each answer is a Docusaurus
 * <details>; opening one is a click on its summary, so the same height
 * animation runs whether a reader opens one answer or all of them.
 */
export default function QaControls({total}: Props) {
  const {i18n} = useDocusaurusContext();
  const isAr = i18n.currentLocale === 'ar';

  const setAll = useCallback((open: boolean) => {
    document.querySelectorAll<HTMLDetailsElement>('details.qa-item').forEach((el) => {
      const isOpen = el.getAttribute('data-collapsed') === 'false';
      if (isOpen !== open) {
        el.querySelector<HTMLElement>(':scope > summary')?.click();
      }
    });
  }, []);

  return (
    <div className="qa-controls" role="group" aria-label={isAr ? 'التحكم في الإجابات' : 'Answer controls'}>
      <p className="qa-controls__text">
        {isAr
          ? `عدد الأسئلة: ${total}. الإجابات مطوية حتى تجرب الإجابة بنفسك أولاً، ثم افتح السؤال للمقارنة.`
          : `${total} questions. The answers are folded so you can try each one yourself first, then open it to compare.`}
      </p>
      <div className="qa-controls__buttons">
        <button type="button" className="qa-controls__btn" onClick={() => setAll(true)}>
          {isAr ? 'إظهار كل الإجابات' : 'Show all answers'}
        </button>
        <button type="button" className="qa-controls__btn" onClick={() => setAll(false)}>
          {isAr ? 'إخفاء كل الإجابات' : 'Hide all answers'}
        </button>
      </div>
    </div>
  );
}
