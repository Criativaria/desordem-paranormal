import { useState, useCallback } from "react";
import { getMobileWikiUrl } from "../utils/wiki-url";

export function useWikiPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [wikiLink, setWikiLink] = useState<string | null>(null);

  const openWiki = useCallback((link: string) => {
    const mobileLink = getMobileWikiUrl(link);
    setWikiLink(mobileLink);
    setIsOpen(true);
  }, []);

  const closeWiki = useCallback(() => {
    setIsOpen(false);
    setWikiLink(null);
  }, []);

  return {
    isOpen,
    wikiLink,
    openWiki,
    closeWiki,
  };
}
