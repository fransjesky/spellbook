"use client";

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";
import { TerminalIcon } from "lucide-react";

export const TerminalPreview = () => (
  <CodeBlock className="text-xs bg-gray-100 select-none">
    <CodeBlockHeader className="justify-between border-b dark:border-white/5 pb-3">
      <CodeBlockTitle className="font-heading">
        <TerminalIcon aria-hidden="true" /> Terminal
      </CodeBlockTitle>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-rose-400" />
      </span>
    </CodeBlockHeader>
    <CodeBlockContent className="space-y-1 leading-relaxed">
      <CodeBlockLine>
        <span className="text-orange-500 mr-2">$</span>
        {useHighlightedCode("cargo run", "bash")}
      </CodeBlockLine>
      <CodeBlockLine className="text-emerald-400">
        Compiling rust_fundamentals...
      </CodeBlockLine>
      <CodeBlockLine className="text-muted-foreground">
        Finished in 0.42s
      </CodeBlockLine>
      <CodeBlockLine className="mt-2 text-foreground">
        Learn Rust. Practice. Build. 🦀
      </CodeBlockLine>
      <CodeBlockLine className="text-foreground">
        Lessons completed: 1
      </CodeBlockLine>
    </CodeBlockContent>
  </CodeBlock>
);
