"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";

interface SourceCodeProps {
  source: string;
}

export const SourceCodePreview = ({ source }: SourceCodeProps) => {
  const codes = useHighlightedCode(source, "rust");

  return (
    <CodeBlock className="text-xs bg-gray-100">
      <CodeBlockHeader className="justify-between border-b dark:border-white/5 pb-3">
        <CodeBlockTitle className="font-heading">src/main.rs</CodeBlockTitle>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-rose-400" />
        </span>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers className="leading-relaxed scrollbar-none">
        {codes.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
};
