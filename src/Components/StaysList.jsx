import { useContext } from "react";
import { StaysContext } from "../Context/StaysContext";
import Cards from "./Cards";
import Loader from "./Loader";

export default function StaysList() {
    const { filtered, loading } = useContext(StaysContext);

    if (loading) return <Loader />;
    if (!filtered.length)
        return <div className="loader">
            <div className="loading-text">
                No se encontraron Estancias<span className="dot">.</span>
                <span className="dot">.</span>
                <span className="dot">.</span>
            </div>
            <div className="loading-bar-background">
                <div className="loading-bar">
                    <div className="white-bars-container">
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                        <div className="white-bar" />
                    </div>
                </div>
            </div>
        </div>
            ;

    return (
        <div>
            <div className="flex justify-between items-center mt-5">
                <h1 className="font-bold text-2xl flex items-center">Stays in Finland</h1>
                <p id="numeroStays" className="text-sm text-gray-600 dark:text-slate-400 flex items-center justify-center"><span>{filtered.length}</span>
                    <span className="ml-1">stay{filtered.length > 1 ? "s" : ""}</span></p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-5">
                {filtered.map((stay, i) => (
                    <Cards key={i} stay={stay} />
                ))}
            </div>

        </div>

    );
}
