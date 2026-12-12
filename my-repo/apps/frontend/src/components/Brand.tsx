import { Box } from "lucide-react";
export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand">
      <span className="brand-mark">
        <Box size={18} />
      </span>
      {!compact && <span>devin</span>}
    </div>
  );
}
