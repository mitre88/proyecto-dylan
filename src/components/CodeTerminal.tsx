interface CodeTerminalProps {
  language?: "python" | "javascript" | "shell" | "text";
  code: string;
  output?: string;
  className?: string;
}

const langLabels: Record<NonNullable<CodeTerminalProps["language"]>, string> = {
  python: "PYTHON",
  javascript: "JS",
  shell: "TERMINAL",
  text: "EJEMPLO",
};

export default function CodeTerminal({
  language = "text",
  code,
  output,
  className = "",
}: CodeTerminalProps) {
  return (
    <div className={`pixel-border bg-[#1A1A1A] text-[#5DBB46] ${className}`}>
      <div className="flex items-center justify-between bg-[#222] px-3 py-1 border-b-2 border-black">
        <div className="flex gap-1.5">
          <span className="block w-3 h-3 bg-[#D6243A] border border-black" />
          <span className="block w-3 h-3 bg-[#F8C300] border border-black" />
          <span className="block w-3 h-3 bg-[#5DBB46] border border-black" />
        </div>
        <span className="font-display text-[9px] text-white">
          {langLabels[language]}
        </span>
      </div>
      <pre className="px-3 py-3 text-[15px] leading-snug whitespace-pre-wrap break-words font-body">
        <code>{code}</code>
      </pre>
      {output && (
        <div className="border-t-2 border-black px-3 py-2 bg-[#0E0E0E] text-[#A0A0A0] text-[14px] font-body">
          <span className="text-[#F8C300]">▶ output:</span>
          <pre className="whitespace-pre-wrap break-words mt-1">{output}</pre>
        </div>
      )}
    </div>
  );
}
