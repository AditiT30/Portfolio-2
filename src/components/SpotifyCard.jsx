import {Music} from "lucide-react";
import Card from "./Card.jsx";
const SpotifyCard = ({DATA}) => (
    <Card className="group flex flex-col justify-between h-full min-h-[180px]">
        <div className="flex items-center gap-2 text-gray-400 mb-3">
            <Music size={14} />
            <span className="text-xs font-medium uppercase tracking-wider">Last Played</span>
        </div>
        <div>
            <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-800 to-black flex items-center justify-center shadow-sm">
                    <Music size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-green-700 truncate">
                        {DATA.lastSong.title}
                    </p>
                    <p className="text-xs text-gray-400 truncate">{DATA.lastSong.artist}</p>
                </div>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-green-700 to-black transition-all duration-1000"
                    style={{ width: `${DATA.lastSong.progress}%` }}
                />
            </div>
        </div>
    </Card>
);
export default SpotifyCard;