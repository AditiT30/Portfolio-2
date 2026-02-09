import Card from "./Card";
const StatsCard = ({ icon: Icon, label, value, suffix = "" }) => (
    <Card className="group flex flex-col justify-between h-full min-h-[180px]">
        <div className="flex items-center gap-2 text-gray-400 mb-3">
            <Icon size={14} />
            <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
        </div>
        <div>
      <span
          className="text-4xl font-bold text-green-800 tabular-nums"
          style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {value}
      </span>
            {suffix && <span className="text-sm text-gray-400 ml-1 font-medium">{suffix}</span>}
        </div>
    </Card>
);
export default StatsCard;