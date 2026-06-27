"use client";

import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";

interface HeadingItem {
  id: string;
  level: number;
  text: string;
}

interface Props {
  contentKey: string;
}

export function ChapterNavigator({ contentKey }: Props) {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-markdown-article] h2, [data-markdown-article] h3, [data-markdown-article] h4",
      ),
    );

    const items = elements
      .filter((heading) => heading.id && heading.textContent?.trim())
      .map((heading) => ({
        id: heading.id,
        level: Number(heading.tagName.slice(1)),
        text: heading.textContent?.trim() ?? "",
      }));

    setHeadings(items);
    setActiveId(items[0]?.id ?? "");

    if (items.length === 0) return;

    const visibleHeadings = new Map<string, IntersectionObserverEntry>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeadings.set(entry.target.id, entry);
        }

        const visible = items.find((item) => visibleHeadings.get(item.id)?.isIntersecting);
        if (visible) {
          setActiveId(visible.id);
          return;
        }

        const passed = [...elements]
          .reverse()
          .find((heading) => heading.getBoundingClientRect().top < 140);

        if (passed) setActiveId(passed.id);
      },
      {
        rootMargin: "-96px 0px -72% 0px",
        threshold: 0,
      },
    );

    for (const heading of elements) observer.observe(heading);

    return () => observer.disconnect();
  }, [contentKey]);

  if (headings.length === 0) return null;

  function navigateTo(id: string) {
    const heading = document.getElementById(id);
    if (!heading) return;

    setActiveId(id);
    heading.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  const activeIndex = headings.findIndex((heading) => heading.id === activeId);
  const progress = Math.max(8, ((activeIndex + 1) / headings.length) * 100);

  return (
    <aside className="chapter-navigator" aria-label="Navegação deste capítulo">
      <div className="chapter-navigator-title">
        <ListTree aria-hidden="true" />
        <span>Neste capítulo</span>
      </div>

      <div className="chapter-navigator-progress" aria-hidden="true">
        <span style={{ height: `${progress}%` }} />
      </div>

      <nav>
        <ol>
          {headings.map((heading) => (
            <li key={heading.id}>
              <button
                type="button"
                className={heading.id === activeId ? "active" : undefined}
                data-level={heading.level}
                aria-current={heading.id === activeId ? "location" : undefined}
                onClick={() => navigateTo(heading.id)}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
