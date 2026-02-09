import {Clock, MapPin} from "lucide-react";
import Card from "./Card.jsx";
import {useEffect,useState} from "react";


//Custom Clock Hook
const useCurrentTime = () => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(id);
    }, []);
    return time;
};


const LocationCard = ({DATA}) => {
    const time = useCurrentTime();
    const formatted = time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
    return (
        <Card className="group flex flex-col justify-between h-full min-h-[180px]">
            <div className="flex items-center gap-2 text-gray-400 mb-3">
                <MapPin size={14} />
                <span className="text-xs font-medium uppercase tracking-wider">Location</span>
            </div>
            <div>
                <p className="text-lg font-semibold text-green-800">{DATA.location}</p>
                <div className="flex items-center gap-1.5 mt-1 text-gray-400">
                    <Clock size={13} />
                    <span className="text-sm font-mono tabular-nums">{formatted}</span>
                    <span className="text-xs text-gray-300 ml-1">{DATA.timezone}</span>
                </div>
            </div>
        </Card>
    );
};
export default LocationCard;