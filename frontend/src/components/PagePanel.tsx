import { FloatingWindow } from "./FloatingWindow";
import { Page } from "./page";
import type { page } from "../dtos/wiki-types";
import type { Connection } from "../utils/page-connections";

interface PagePanelProps {
  page: page | null;
  connections: Connection[];
  isOpen: boolean;
  onClose: () => void;
  onConnectionHover?: (nodeId: number | null) => void;
  onCategoryHover?: (category: string | null) => void;
  onConnectionClick?: (nodeId: number) => void;
  onTitleClick?: (wikiLink: string) => void;
  zIndex: number;
  onFocus: () => void;
}

export function PagePanel({
  page, connections, isOpen, onClose,
  onConnectionHover, onCategoryHover, onConnectionClick, onTitleClick,
  zIndex, onFocus,
}: PagePanelProps) {
  return (
    <FloatingWindow
      title={page?.name ?? "PÁGINA"}
      onTitleClick={page?.link && onTitleClick ? () => onTitleClick(page.link) : undefined}
      isOpen={isOpen && !!page}
      onClose={onClose}
      defaultX={typeof window !== "undefined" ? window.innerWidth - 420 : 800}
      defaultY={20}
      defaultWidth={400}
      defaultHeight={600}
      minWidth={280}
      minHeight={200}
      zIndex={zIndex}
      onFocus={onFocus}
    >
      {page && (
        <Page
          name={page.name}
          categories={page.categories}
          connections={connections}
          currentNodeId={page.id}
          onConnectionHover={onConnectionHover}
          onCategoryHover={onCategoryHover}
          onConnectionClick={onConnectionClick}
          wikiLink={page.link}
          hideHeader
        />
      )}
    </FloatingWindow>
  );
}
