import { useState, useRef, useCallback, useEffect, type ReactNode } from "react";

type SnapLayout = "left-half" | "right-half" | "left-third" | "right-third" | "full";
type ResizeDir = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

interface WinState { x: number; y: number; width: number; height: number; }

function getSnapRect(layout: SnapLayout): WinState {
  const W = window.innerWidth, H = window.innerHeight;
  switch (layout) {
    case "left-half":   return { x: 0, y: 0, width: W / 2, height: H };
    case "right-half":  return { x: W / 2, y: 0, width: W / 2, height: H };
    case "left-third":  return { x: 0, y: 0, width: W / 3, height: H };
    case "right-third": return { x: (W * 2) / 3, y: 0, width: W / 3, height: H };
    case "full":        return { x: 0, y: 0, width: W, height: H };
  }
}

function detectEdgeSnap(mx: number, my: number): SnapLayout | null {
  const W = window.innerWidth;
  if (my < 8) return "full";
  if (mx < 16) return "left-half";
  if (mx > W - 16) return "right-half";
  return null;
}

const SNAP_LAYOUTS: { id: SnapLayout; label: string; preview: ReactNode }[] = [
  {
    id: "left-half",
    label: "Esquerda ½",
    preview: (
      <div className="flex gap-0.5 w-full h-full">
        <div className="bg-nexus-primary flex-1 rounded-sm" />
        <div className="bg-nexus-border flex-1 rounded-sm" />
      </div>
    ),
  },
  {
    id: "right-half",
    label: "Direita ½",
    preview: (
      <div className="flex gap-0.5 w-full h-full">
        <div className="bg-nexus-border flex-1 rounded-sm" />
        <div className="bg-nexus-primary flex-1 rounded-sm" />
      </div>
    ),
  },
  {
    id: "left-third",
    label: "Esquerda ⅓",
    preview: (
      <div className="flex gap-0.5 w-full h-full">
        <div className="bg-nexus-primary rounded-sm" style={{ flex: 1 }} />
        <div className="bg-nexus-border rounded-sm" style={{ flex: 2 }} />
      </div>
    ),
  },
  {
    id: "right-third",
    label: "Direita ⅓",
    preview: (
      <div className="flex gap-0.5 w-full h-full">
        <div className="bg-nexus-border rounded-sm" style={{ flex: 2 }} />
        <div className="bg-nexus-primary rounded-sm" style={{ flex: 1 }} />
      </div>
    ),
  },
  {
    id: "full",
    label: "Tela inteira",
    preview: <div className="bg-nexus-primary w-full h-full rounded-sm" />,
  },
];

interface Props {
  title: string;
  onTitleClick?: () => void;
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  defaultX: number;
  defaultY: number;
  defaultWidth: number;
  defaultHeight: number;
  minWidth?: number;
  minHeight?: number;
  zIndex: number;
  onFocus: () => void;
}

export function FloatingWindow({
  title, onTitleClick,
  children, isOpen, onClose,
  defaultX, defaultY, defaultWidth, defaultHeight,
  minWidth = 280, minHeight = 200,
  zIndex, onFocus,
}: Props) {
  const [win, setWin] = useState<WinState>({ x: defaultX, y: defaultY, width: defaultWidth, height: defaultHeight });
  const [showSnapMenu, setShowSnapMenu] = useState(false);
  const [hoveredSnap, setHoveredSnap] = useState<SnapLayout | null>(null);
  const [dragSnapZone, setDragSnapZone] = useState<SnapLayout | null>(null);

  const winRef = useRef(win);
  winRef.current = win;
  const dragRef = useRef<{ startMx: number; startMy: number; startX: number; startY: number } | null>(null);
  const resizeRef = useRef<{ dir: ResizeDir; startMx: number; startMy: number; startWin: WinState } | null>(null);
  const dragSnapZoneRef = useRef<SnapLayout | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      setWin({ x: defaultX, y: defaultY, width: defaultWidth, height: defaultHeight });
      wasOpen.current = true;
    }
    if (!isOpen) wasOpen.current = false;
  }, [isOpen, defaultX, defaultY, defaultWidth, defaultHeight]);

  const applySnap = useCallback((layout: SnapLayout) => {
    setWin(getSnapRect(layout));
    setShowSnapMenu(false);
    setHoveredSnap(null);
    setDragSnapZone(null);
    dragSnapZoneRef.current = null;
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (resizeRef.current) {
        const { dir, startMx, startMy, startWin } = resizeRef.current;
        const dx = e.clientX - startMx;
        const dy = e.clientY - startMy;
        let { x, y, width, height } = startWin;
        if (dir.includes("e")) width = Math.max(minWidth, startWin.width + dx);
        if (dir.includes("s")) height = Math.max(minHeight, startWin.height + dy);
        if (dir.includes("w")) {
          const nw = Math.max(minWidth, startWin.width - dx);
          x = startWin.x + startWin.width - nw;
          width = nw;
        }
        if (dir.includes("n")) {
          const nh = Math.max(minHeight, startWin.height - dy);
          y = startWin.y + startWin.height - nh;
          height = nh;
        }
        setWin({ x, y, width, height });
      } else if (dragRef.current) {
        const { startMx, startMy, startX, startY } = dragRef.current;
        const { width, height } = winRef.current;
        const nx = Math.max(0, Math.min(window.innerWidth - width, startX + e.clientX - startMx));
        const ny = Math.max(0, Math.min(window.innerHeight - height, startY + e.clientY - startMy));
        setWin(prev => ({ ...prev, x: nx, y: ny }));
        const zone = detectEdgeSnap(e.clientX, e.clientY);
        dragSnapZoneRef.current = zone;
        setDragSnapZone(zone);
      }
    };

    const onUp = () => {
      if (dragRef.current) {
        const zone = dragSnapZoneRef.current;
        if (zone) applySnap(zone);
        dragRef.current = null;
        dragSnapZoneRef.current = null;
        setDragSnapZone(null);
      }
      resizeRef.current = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [minWidth, minHeight, applySnap]);

  const onTitlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startMx: e.clientX, startMy: e.clientY, startX: winRef.current.x, startY: winRef.current.y };
    onFocus();
  }, [onFocus]);

  const onResizePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>, dir: ResizeDir) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeRef.current = { dir, startMx: e.clientX, startMy: e.clientY, startWin: { ...winRef.current } };
    onFocus();
  }, [onFocus]);

  if (!isOpen) return null;

  const snapPreviewRect = hoveredSnap ? getSnapRect(hoveredSnap) : null;
  const dragSnapRect = dragSnapZone ? getSnapRect(dragSnapZone) : null;

  return (
    <>
      {/* Edge-drag snap highlight */}
      {dragSnapRect && (
        <div
          className="fixed pointer-events-none border-2 border-nexus-primary/50 bg-nexus-primary/10 transition-all duration-100"
          style={{ left: dragSnapRect.x, top: dragSnapRect.y, width: dragSnapRect.width, height: dragSnapRect.height, zIndex: zIndex - 1 }}
        />
      )}

      {/* Snap menu hover preview */}
      {snapPreviewRect && showSnapMenu && (
        <div
          className="fixed pointer-events-none border border-nexus-primary/40 bg-nexus-primary/8 transition-all duration-100"
          style={{ left: snapPreviewRect.x, top: snapPreviewRect.y, width: snapPreviewRect.width, height: snapPreviewRect.height, zIndex: zIndex - 1 }}
        />
      )}

      {/* Window */}
      <div
        className="fixed flex flex-col bg-nexus-surface border border-nexus-primary shadow-[0_0_20px_-4px_var(--color-nexus-primary-dim)]"
        style={{ left: win.x, top: win.y, width: win.width, height: win.height, zIndex }}
        onPointerDown={onFocus}
      >
        {/* Title bar */}
        <div
          className="flex items-center justify-between px-3 h-9 flex-shrink-0 border-b border-nexus-border bg-nexus-surface cursor-grab active:cursor-grabbing select-none"
          onPointerDown={onTitlePointerDown}
        >
          <span
            className={`text-nexus-primary text-xs font-bold tracking-wider glow-text truncate max-w-[70%] ${onTitleClick ? "cursor-pointer hover:text-nexus-primary/70 transition-colors" : ""}`}
            onClick={onTitleClick}
            onPointerDown={(e) => { if (onTitleClick) e.stopPropagation(); }}
          >
            {title}
          </span>

          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Snap layout button */}
            <div className="relative">
              <button
                className="w-6 h-6 flex items-center justify-center text-nexus-primary/70 hover:text-nexus-primary hover:bg-nexus-primary/10 border border-transparent hover:border-nexus-primary/30 transition-colors"
                onMouseEnter={() => setShowSnapMenu(true)}
                onMouseLeave={() => { if (!hoveredSnap) setShowSnapMenu(false); }}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Layouts de encaixe"
              >
                <svg width="11" height="11" viewBox="0 0 10 10" fill="currentColor">
                  <rect x="0" y="0" width="4" height="4" rx="0.5" />
                  <rect x="6" y="0" width="4" height="4" rx="0.5" />
                  <rect x="0" y="6" width="4" height="4" rx="0.5" />
                  <rect x="6" y="6" width="4" height="4" rx="0.5" />
                </svg>
              </button>

              {showSnapMenu && (
                <div
                  className="absolute right-0 top-full mt-1 bg-nexus-surface border border-nexus-primary/60 p-2 shadow-[0_0_16px_-4px_var(--color-nexus-primary-dim)]"
                  style={{ width: 168, zIndex: zIndex + 1 }}
                  onMouseEnter={() => setShowSnapMenu(true)}
                  onMouseLeave={() => { setShowSnapMenu(false); setHoveredSnap(null); }}
                >
                  <p className="text-text-muted text-[9px] tracking-widest mb-2">LAYOUTS</p>
                  <div className="grid grid-cols-2 gap-1 mb-1">
                    {SNAP_LAYOUTS.slice(0, 4).map((layout) => (
                      <button
                        key={layout.id}
                        className={`h-9 p-1.5 border transition-colors ${
                          hoveredSnap === layout.id
                            ? "border-nexus-primary bg-nexus-primary/10"
                            : "border-nexus-border hover:border-nexus-primary/50"
                        }`}
                        onMouseEnter={() => setHoveredSnap(layout.id)}
                        onMouseLeave={() => setHoveredSnap(null)}
                        onClick={() => applySnap(layout.id)}
                        onPointerDown={(e) => e.stopPropagation()}
                        title={layout.label}
                      >
                        {layout.preview}
                      </button>
                    ))}
                  </div>
                  <button
                    className={`w-full h-7 p-1.5 border transition-colors ${
                      hoveredSnap === "full"
                        ? "border-nexus-primary bg-nexus-primary/10"
                        : "border-nexus-border hover:border-nexus-primary/50"
                    }`}
                    onMouseEnter={() => setHoveredSnap("full")}
                    onMouseLeave={() => setHoveredSnap(null)}
                    onClick={() => applySnap("full")}
                    onPointerDown={(e) => e.stopPropagation()}
                    title="Tela inteira"
                  >
                    {SNAP_LAYOUTS[4].preview}
                  </button>
                </div>
              )}
            </div>

            {/* Close button */}
            <button
              className="w-6 h-6 flex items-center justify-center text-nexus-primary/70 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/40 transition-colors"
              onClick={onClose}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Fechar"
            >
              <span className="text-base leading-none">×</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>

        {/* Resize handles — edges */}
        <div className="absolute top-0 left-3 right-3 h-1 cursor-n-resize" onPointerDown={(e) => onResizePointerDown(e, "n")} />
        <div className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize" onPointerDown={(e) => onResizePointerDown(e, "s")} />
        <div className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize" onPointerDown={(e) => onResizePointerDown(e, "w")} />
        <div className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize" onPointerDown={(e) => onResizePointerDown(e, "e")} />
        {/* Resize handles — corners */}
        <div className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize" onPointerDown={(e) => onResizePointerDown(e, "nw")} />
        <div className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize" onPointerDown={(e) => onResizePointerDown(e, "ne")} />
        <div className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize" onPointerDown={(e) => onResizePointerDown(e, "sw")} />
        <div className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize" onPointerDown={(e) => onResizePointerDown(e, "se")} />
      </div>
    </>
  );
}
