interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "搜索日报..." }: SearchBarProps) {
  return (
    <div className="relative max-w-[400px]">
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="7" cy="7" r="5" />
        <path d="M11 11l3 3" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2.5 text-sm text-charcoal bg-cream border border-border-light rounded-[8px] placeholder:text-muted/50 focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-0"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:opacity-70 transition-opacity cursor-pointer bg-transparent border-0 p-0 flex items-center justify-center w-5 h-5"
          aria-label="清除搜索"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3l8 8M11 3l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}
