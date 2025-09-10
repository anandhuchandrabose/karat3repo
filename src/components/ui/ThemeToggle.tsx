// src/components/ThemeToggle.tsx
import { DIcons } from "dicons";

function handleScrollTop() {
  window.scroll({
    top: 0,
    behavior: "smooth",
  });
}

const ThemeToggle: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center rounded-full border border-zinc-700 bg-gray-900">
        <button
          type="button"
          onClick={handleScrollTop}
          className="p-2 text-zinc-400 hover:text-white"
          aria-label="Scroll to top"
        >
          <DIcons.ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};

export default ThemeToggle;