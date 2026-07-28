interface PillFilterProps {
  options: string[];
  active: string;
  onChange: (option: string) => void;
}

export default function PillFilter({ options, active, onChange }: PillFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-4 py-1.5 text-sm rounded-full cursor-pointer transition-colors ${
            active === option
              ? "bg-charcoal text-offwhite"
              : "border border-border-light text-charcoal hover:border-charcoal/40"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
