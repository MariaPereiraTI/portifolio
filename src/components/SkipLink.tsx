import { useContent } from '../i18n/content';
import { focusRing } from '../lib/interaction';

/** Primeiro item da tabulação: pula o menu e vai direto ao conteúdo. */
export default function SkipLink() {
  const t = useContent();
  return (
    <a
      href="#conteudo"
      className={`fixed left-4 top-4 z-50 -translate-y-[200%] bg-paper px-4 py-3 text-sm font-semibold text-ink no-underline transition-transform duration-150 ease-out-strong focus:translate-y-0 ${focusRing}`}
    >
      {t.nav.skip}
    </a>
  );
}
