"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useCallback,
  type MouseEvent as ReactMouseEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { useTheme } from "next-themes";
import { ZoomIn, ZoomOut, RotateCcw, Maximize2, X } from "lucide-react";

interface Props {
  code: string;
}

/**
 * MermaidChart com viewer interativo:
 *   • Mermaid renderiza em tamanho natural (useMaxWidth: false) → texto legível
 *   • Container faz scroll horizontal/vertical quando precisa
 *   • Toolbar: zoom in/out, reset, fullscreen
 *   • Mouse wheel: zoom (com Ctrl/⌘) ou scroll vertical
 *   • Click+drag: pan
 *   • Modal fullscreen (90% da tela) com os mesmos controles
 */
export function MermaidChart({ code }: Props) {
  const id = useId().replace(/:/g, "");
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: resolvedTheme === "dark" ? "dark" : "default",
          securityLevel: "loose",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          themeVariables: {
            fontSize:           "22px",
            fontFamily:         "ui-sans-serif, system-ui, sans-serif",
            primaryColor:        resolvedTheme === "dark" ? "#1A202C" : "#FFFFFF",
            primaryTextColor:    resolvedTheme === "dark" ? "#F8F9FA" : "#2D3748",
            primaryBorderColor: resolvedTheme === "dark" ? "#3A4656" : "#D8DEE6",
            lineColor:           resolvedTheme === "dark" ? "#63B3ED" : "#3182CE",
            secondaryColor:      resolvedTheme === "dark" ? "#2D3748" : "#F5F5F5",
            tertiaryColor:       resolvedTheme === "dark" ? "#282A36" : "#F8F9FA",
          },

          // ⚠️ useMaxWidth: false em TODOS — preserva tamanho natural e legibilidade.
          // O viewer abaixo cuida do scroll/zoom/pan.
          flowchart: {
            useMaxWidth:  false,
            htmlLabels:   true,
            curve:        "basis",
            nodeSpacing:  60,
            rankSpacing:  70,
            padding:      18,
          },
          sequence: {
            useMaxWidth:      false,
            actorFontSize:    22,
            noteFontSize:     20,
            messageFontSize:  20,
            boxMargin:        12,
            actorMargin:      72,
          },
          gantt:    { fontSize: 22, useMaxWidth: false },
          journey:  { useMaxWidth: false, leftMargin: 100 },
          class:    { useMaxWidth: false },
          state:    { useMaxWidth: false },
          er:       { useMaxWidth: false, fontSize: 20 },
          pie:      { useMaxWidth: false, textPosition: 0.75 },
          mindmap:  { useMaxWidth: false, padding: 24 },
          timeline: { useMaxWidth: false },
        });

        const { svg: rendered } = await mermaid.render(`m-${id}`, code);
        if (!cancelled) {
          setSvg(rendered);
          setError(null);
        }
      } catch (e) {
        if (!cancelled)
          setError((e as Error)?.message ?? "Erro ao renderizar Mermaid");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id, resolvedTheme]);

  if (error) {
    return (
      <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
        ⚠️ Falha ao renderizar diagrama: {error}
        <pre className="mt-2 whitespace-pre-wrap text-xs opacity-70">{code}</pre>
      </div>
    );
  }

  return (
    <>
      <DiagramViewer
        svg={svg}
        onOpenFullscreen={() => setFullscreen(true)}
      />
      {fullscreen && (
        <FullscreenModal svg={svg} onClose={() => setFullscreen(false)} />
      )}
    </>
  );
}

/* ─────────────────────────────────────────────────────
   Viewer com toolbar, zoom, pan
   ───────────────────────────────────────────────────── */

interface ViewerProps {
  svg: string;
  onOpenFullscreen?: () => void;
  className?: string;
  initialZoom?: number;
}

const MIN_ZOOM = 0.4;
const MAX_ZOOM = 5;

function DiagramViewer({
  svg,
  onOpenFullscreen,
  className = "",
  initialZoom = 1,
}: ViewerProps) {
  const [zoom, setZoom] = useState(initialZoom);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  const clampZoom = (z: number) =>
    Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));

  const zoomIn  = useCallback(() => setZoom((z) => clampZoom(z * 1.25)), []);
  const zoomOut = useCallback(() => setZoom((z) => clampZoom(z / 1.25)), []);
  const reset   = useCallback(() => {
    setZoom(initialZoom);
    setPan({ x: 0, y: 0 });
  }, [initialZoom]);

  const onMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    setDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.preventDefault();
  };

  const onMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPan({
      x: dragStart.current.panX + (e.clientX - dragStart.current.x),
      y: dragStart.current.panY + (e.clientY - dragStart.current.y),
    });
  };

  const stopDrag = () => setDragging(false);

  const onWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    // Ctrl/⌘ + scroll: zoom. Sem modificador: scroll normal.
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom((z) => clampZoom(z * delta));
  };

  return (
    <div className={`mermaid-host ${className}`}>
      <div className="mermaid-toolbar">
        <button type="button" onClick={zoomOut} title="Diminuir zoom (Ctrl + scroll)">
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="mermaid-zoom-label">{Math.round(zoom * 100)}%</span>
        <button type="button" onClick={zoomIn} title="Aumentar zoom (Ctrl + scroll)">
          <ZoomIn className="h-4 w-4" />
        </button>
        <button type="button" onClick={reset} title="Resetar (zoom 100%, posição inicial)">
          <RotateCcw className="h-4 w-4" />
        </button>
        {onOpenFullscreen && (
          <button
            type="button"
            onClick={onOpenFullscreen}
            title="Abrir em tela cheia"
            className="mermaid-toolbar-spacer"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <div
        ref={canvasRef}
        className="mermaid-canvas"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onWheel={onWheel}
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        <div
          className="mermaid-stage"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   Modal fullscreen
   ───────────────────────────────────────────────────── */

function FullscreenModal({
  svg,
  onClose,
}: {
  svg: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="mermaid-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="mermaid-modal-frame"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="mermaid-modal-close"
          onClick={onClose}
          aria-label="Fechar"
          title="Fechar (Esc)"
        >
          <X className="h-5 w-5" />
        </button>
        <DiagramViewer
          svg={svg}
          className="mermaid-host-fullscreen"
          initialZoom={1}
        />
      </div>
    </div>
  );
}
