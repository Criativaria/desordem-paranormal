import { useState, useCallback } from "react";
import { pagesMap, allConnections } from "../nodes-treatment";
import { getPageConnections } from "../utils/page-connections";
import type { page } from "../dtos/wiki-types";
import type { Connection } from "../utils/page-connections";

export function usePagePanel() {
  const [selectedPage, setSelectedPage] = useState<page | null>(null);
  const [pageConnections, setPageConnections] = useState<Connection[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openPage = useCallback((nodeId: number) => {
    const page = pagesMap.get(nodeId);
    if (!page) return;

    const connections = getPageConnections(nodeId, pagesMap, allConnections);
    setSelectedPage(page);
    setPageConnections(connections);
    setIsOpen(true);
  }, []);

  const closePage = useCallback(() => {
    setIsOpen(false);
    setSelectedPage(null);
    setPageConnections([]);
  }, []);

  return {
    selectedPage,
    pageConnections,
    isOpen,
    openPage,
    closePage,
  };
}
