import { FileText } from "lucide-react";

/** Anexo é PDF? O path do upload sempre termina com a extensão original. */
export function isPdfUrl(url: string): boolean {
  return /\.pdf($|\?)/i.test(url);
}

/**
 * Miniatura de anexo de tarefa: imagem vira <img>; PDF vira um cartão com
 * ícone (o <img> de um PDF aparecia como imagem quebrada).
 */
export function AttachmentThumb({ url, className = "" }: { url: string; className?: string }) {
  if (isPdfUrl(url)) {
    return (
      <div className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400 ${className}`}>
        <FileText className="h-1/3 w-1/3 max-h-10 max-w-10" />
        <span className="text-[10px] font-semibold">PDF</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="anexo" className={`h-full w-full object-cover ${className}`} />
  );
}
