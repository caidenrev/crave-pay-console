import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CodeTabItem {
  label: string;
  language?: string;
  code: string;
}

export interface DocsCodeTabsProps {
  tabs: CodeTabItem[];
  filename?: string;
  className?: string;
}

export const DocsCodeTabs: React.FC<DocsCodeTabsProps> = ({
  tabs,
  filename,
  className = "",
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = tabs[activeTab] || tabs[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={`my-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] overflow-hidden shadow-md text-white ${className}`}>
      {/* Header bar: Tabs / Filename & Copy button */}
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 bg-[#0A101D]">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === idx
                  ? "bg-white/15 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
          {filename && (
            <span className="text-[11.5px] font-mono text-slate-400 ml-2 px-2 py-0.5 border-l border-white/10">
              {filename}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Tersalin" : "Salin kode"}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 ml-2"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#22C55E]" />
              <span className="text-[#22C55E]">Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>

      {/* Code body */}
      <div className="relative">
        <pre className="p-4 sm:p-5 text-[12.5px] font-mono leading-relaxed text-[#E2E8F0] overflow-x-auto whitespace-pre selection:bg-[#2D3FE7] selection:text-white">
          <code>{current.code}</code>
        </pre>
      </div>
    </div>
  );
};

export const DocsCodeBlock: React.FC<{
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}> = ({ code, language = "bash", filename, className = "" }) => {
  return (
    <DocsCodeTabs
      tabs={[{ label: language.toUpperCase(), language, code }]}
      filename={filename}
      className={className}
    />
  );
};
