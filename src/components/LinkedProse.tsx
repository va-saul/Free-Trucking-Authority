import { Fragment, useMemo, type ReactNode } from "react";
import { INLINE_KEYWORD_LINKS } from "../data/articles";
import SmartLink from "./SmartLink";

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface LinkedProseProps {
  text: string;
  currentPath: string;
  maxLinks?: number;
}

/**
 * Turns curated trucking keywords inside prose/FAQ answers into real clickable
 * internal <a href="..."> links pointing to dedicated Web Articles and tools,
 * without ever linking a page to itself or stuffing duplicate target links.
 */
export default function LinkedProse({
  text,
  currentPath,
  maxLinks = 3,
}: LinkedProseProps) {
  const nodes = useMemo(() => {
    const eligible = INLINE_KEYWORD_LINKS.filter((item) => item.to !== currentPath);
    if (eligible.length === 0 || !text) return [text];

    const usedTargets = new Set<string>();
    let currentSegments: ReactNode[] = [text];

    for (const rule of eligible) {
      if (usedTargets.size >= maxLinks) break;

      const pattern = new RegExp(`\\b(${escapeRegExp(rule.phrase)})\\b`, "i");
      const nextSegments: ReactNode[] = [];
      let matchedThisRule = false;

      for (const seg of currentSegments) {
        if (typeof seg !== "string" || matchedThisRule) {
          nextSegments.push(seg);
          continue;
        }
        const match = pattern.exec(seg);
        if (!match) {
          nextSegments.push(seg);
          continue;
        }
        matchedThisRule = true;
        usedTargets.add(rule.to);
        const before = seg.slice(0, match.index);
        const matchedText = match[0];
        const after = seg.slice(match.index + matchedText.length);
        if (before) nextSegments.push(before);
        nextSegments.push(
          <SmartLink
            key={`${rule.to}-${match.index}`}
            to={rule.to}
            title={rule.title}
            className="text-navy font-semibold underline decoration-amber decoration-2 underline-offset-2 hover:text-amber transition-colors"
          >
            {matchedText}
          </SmartLink>
        );
        if (after) nextSegments.push(after);
      }

      currentSegments = nextSegments;
    }

    return currentSegments;
  }, [text, currentPath, maxLinks]);

  return (
    <>
      {nodes.map((node, idx) => (
        <Fragment key={idx}>{node}</Fragment>
      ))}
    </>
  );
}
