import { FloatingWindow } from "./FloatingWindow";

interface WikiPanelProps {
  isOpen: boolean;
  wikiLink: string | null;
  onClose: () => void;
  zIndex: number;
  onFocus: () => void;
}

export function WikiPanel({ isOpen, wikiLink, onClose, zIndex, onFocus }: WikiPanelProps) {
  return (
    <FloatingWindow
      title="WIKI"
      isOpen={isOpen && !!wikiLink}
      onClose={onClose}
      defaultX={20}
      defaultY={20}
      defaultWidth={560}
      defaultHeight={Math.min(700, typeof window !== "undefined" ? window.innerHeight - 60 : 700)}
      minWidth={320}
      minHeight={240}
      zIndex={zIndex}
      onFocus={onFocus}
    >
      {wikiLink && (
        <iframe
          src={wikiLink}
          className="w-full h-full border-0"
          title="Wiki Content"
        />
      )}
    </FloatingWindow>
  );
}
