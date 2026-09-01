interface PillFilterProps {
  options: string[];
  active: string;
  onChange: (option: string) => void;
  /** 每个选项的数量徽标（可选） */
  counts?: Record<string, number>;
}

export default function PillFilter({ options, active, onChange, counts }: PillFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {options.map((option) => {
        const isActive = active === option;
        const count = counts?.[option];
        return (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-full cursor-pointer transition-colors ${
              isActive
                ? "bg-charcoal text-offwhite btn-inset"
                : "border border-border-light text-charcoal hover:border-charcoal/40"
            }`}
          >
            {option}
            {count !== undefined && (
              <span
                className={`text-[11px] tabular-nums rounded-full px-1.5 leading-[18px] ${
                  isActive ? "bg-cream text-charcoal" : "bg-charcoal-04 text-muted"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
