import { useState } from "react";
import type { Connection } from "../utils/page-connections";
import { getCategoryColor, stripCategoryPrefix } from "../utils/category-colors";

interface PageProps {
  name: string;
  categories: string[];
  connections: Connection[];
  currentNodeId?: number;
  onConnectionHover?: (nodeId: number | null) => void;
  onCategoryHover?: (category: string | null) => void;
  onConnectionClick?: (nodeId: number) => void;
  onClose?: () => void;
  onLocate?: () => void;
  onTitleClick?: (wikiLink: string) => void;
  wikiLink?: string;
  hideHeader?: boolean;
}


export function Page({ name, categories, connections, currentNodeId, onConnectionHover, onCategoryHover, onConnectionClick, onClose, onLocate, onTitleClick, wikiLink, hideHeader }: PageProps) {
  const [activeTab, setActiveTab] = useState<"connections" | "categories">("connections");

  const activeTabCount =
    activeTab === "connections" ? connections.length : categories.length;

  return (
    <div className="bg-nexus-surface/95 p-4 flex flex-col h-full font-tech text-sm">
      {!hideHeader && (
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col gap-2">
            <h2
              className={`text-nexus-primary font-display font-semibold text-xl tracking-widest glow-text leading-tight ${
                onTitleClick && wikiLink ? 'hover:text-nexus-primary/80 cursor-pointer' : ''
              }`}
              onClick={() => {
                if (onTitleClick && wikiLink) onTitleClick(wikiLink);
              }}
            >
              {name}
            </h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="border border-nexus-primary w-8 h-8 flex items-center justify-center text-nexus-primary hover:bg-nexus-primary/10 transition-colors"
              aria-label="Fechar"
            >
              <span className="text-lg leading-none">×</span>
            </button>
          )}
        </div>
      )}

      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex gap-4 mb-4 border-b border-nexus-border">
          <button
            onClick={() => setActiveTab("connections")}
            className={`pb-2 px-1 text-xs transition-colors ${
              activeTab === "connections"
                ? "text-nexus-primary border-b border-nexus-primary glow-text"
                : "text-text-muted hover:text-nexus-primary/70"
            }`}
          >
            CONEXÕES
            {activeTab === "connections" && (
              <span className="ml-2 text-nexus-primary">{activeTabCount}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`pb-2 px-1 text-xs transition-colors ${
              activeTab === "categories"
                ? "text-nexus-primary border-b border-nexus-primary glow-text"
                : "text-text-muted hover:text-nexus-primary/70"
            }`}
          >
            CATEGORIAS
            {activeTab === "categories" && (
              <span className="ml-2 text-nexus-primary">{activeTabCount}</span>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === "connections" && (
            <ul className="space-y-3">
              {connections.map((connection, index) => {
                const color = getCategoryColor(connection.category);
                return (
                  <li
                    key={index}
                    className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer hover:bg-nexus-primary/10 transition-colors px-2 py-1 rounded"
                    onMouseEnter={() => {
                      if (onConnectionHover && currentNodeId) {
                        onConnectionHover(connection.nodeId);
                      }
                    }}
                    onMouseLeave={() => {
                      if (onConnectionHover) {
                        onConnectionHover(null);
                      }
                    }}
                    onClick={() => {
                      if (onConnectionClick) {
                        onConnectionClick(connection.nodeId);
                      }
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-white text-xs truncate">
                      {connection.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {activeTab === "categories" && (
            <ul className="space-y-3">
              {categories.map((category, index) => {
                const cleanCategory = stripCategoryPrefix(category);
                const color = getCategoryColor(cleanCategory);
                return (
                  <li
                    key={index}
                    className="flex items-center gap-3 cursor-pointer hover:bg-nexus-primary/10 transition-colors px-2 py-1 rounded"
                    onMouseEnter={() => {
                      if (onCategoryHover) {
                        onCategoryHover(category);
                      }
                    }}
                    onMouseLeave={() => {
                      if (onCategoryHover) {
                        onCategoryHover(null);
                      }
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-white text-xs">
                      {cleanCategory.toUpperCase()}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {onLocate && (
        <button
          onClick={onLocate}
          className="mt-6 border border-nexus-primary px-4 py-2 text-nexus-primary text-xs hover:bg-nexus-primary/10 transition-colors flex items-center justify-center gap-2"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-nexus-primary"
          >
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="2" fill="currentColor" />
            <line
              x1="8"
              y1="2"
              x2="8"
              y2="0"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="8"
              y1="14"
              x2="8"
              y2="16"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="2"
              y1="8"
              x2="0"
              y2="8"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="14"
              y1="8"
              x2="16"
              y2="8"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <span className="glow-text">LOCATE IN GRID</span>
        </button>
      )}
    </div>
  );
}
