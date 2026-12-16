// Mini-markdown per i testi nei dati: **grassetto** -> <strong>, [testo](/percorso/) -> link. L'input è testo nostro (non utente).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const link = (_: string, text: string, href: string) => {
  const ext = /^https?:\/\//.test(href);
  return `<a href="${href}"${ext ? ' rel="noopener" target="_blank"' : ""}>${text}</a>`;
};
// Il pannello può scrivere *corsivo* o _corsivo_ e "proteggere" alcuni segni con la barra (es. 2012\.): si gestiscono anche questi.
const sbarra = (s: string) => s.replace(/\\([\\`*_{}[\]()#+\-.!>~|])/g, "$1");
export const md = (s: string) =>
  sbarra(
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/__(.+?)__/g, "<strong>$1</strong>")
      .replace(/(^|[^\\*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/(^|[^\\\w])_(?!\s)([^_]+?)_(?!\w)/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\(((?:\/|https?:\/\/|mailto:|tel:)[^)\s]*)\)/g, link),
  );
export const plain = (s: string) => sbarra(s.replace(/\*\*|__/g, "").replace(/(^|[^\\*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, "$1$2").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
