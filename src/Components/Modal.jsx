import React from 'react'
import { useContext, useState } from "react";
import { StaysContext } from "../Context/StaysContext";
import { stays } from '../Data/stays';

export default function Modal({ open,
    onClose,
    city,
    setCity,
    setGuests }) {

    const { filterStays } = useContext(StaysContext);
    const [showCityList, setShowCityList] = useState(false);
    const cityList = [...new Set(stays.map((stay) => stay.city))].filter((c) =>
        c.toLowerCase().includes(city.toLowerCase())
    );

    const [adults, setAdults] = useState(0);
    const [children, setChildren] = useState(0);
    const [showGuests, setShowGuests] = useState(false);

    const totalGuests = adults + children;
    const apply = () => {
        filterStays(city, totalGuests);
        onClose();
    };

    if (!open) return null;

    return (
        <>
            <div
                onClick={onClose}
                id="modal"
                className="fixed inset-0 bg-black/50 items-start justify-center z-50 dark:text-slate-100"
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white dark:bg-slate-900 shadow-xl w-full p-6 dark:text-slate-100">
                    {/* Título */}
                    <p className="text-xs font-semibold text-black dark:text-slate-100 mb-4">
                        Edit your search
                    </p>
                    {/* Contenedor responsive */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                        <div>
                            <p className="text-xs font-semibold text-gray-400 dark:text-slate-100 mb-2">
                                LOCATION
                            </p>
                            <input
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                                placeholder="City"
                                value={city}
                                onFocus={() => setShowCityList(true)}
                                onChange={(e) => setCity(e.target.value)}
                            />
                            {/* LISTA DE CIUDADES */}
                            {showCityList && cityList.length > 0 && (
                                <ul className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                                    {cityList.map((cityItem, i) => (
                                        <li
                                            key={i}
                                            onClick={() => {
                                                setCity(cityItem);
                                                setShowCityList(false);
                                            }}
                                            className="cursor-pointer p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
                                        >
                                            {cityItem}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>


                        {/* GUESTS */}
                        <div>
                            <p className="text-xs font-semibold text-gray-400 dark:text-slate-100 mb-2">
                                GUESTS
                            </p>

                            <div
                                onClick={() => setShowGuests(!showGuests)}
                                className="w-full border border-gray-200 dark:border-slate-600 rounded-xl px-4 py-3 cursor-pointer text-gray-700 dark:text-slate-100"
                            >
                                {totalGuests > 0 ? totalGuests + " guests" : "Add guests"}
                            </div>

                            {/* CONTROLES */}

                            {showGuests && (
                                <div className="mt-4 space-y-4">
                                    {/* Adults */}
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold text-gray-700 dark:text-slate-100">
                                                Adults
                                            </p>
                                            <p className="text-gray-400 dark:text-slate-400 text-sm">
                                                Ages 13 or above
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setAdults(Math.max(0, adults - 1))}
                                                className="w-8 h-8 flex items-center justify-center border rounded-full text-lg hover:bg-gray-100 dark:text-slate-100"
                                            >
                                                −
                                            </button>
                                            <span>{adults}</span>
                                            <button
                                                onClick={() => setAdults(adults + 1)}
                                                className="w-8 h-8 flex items-center justify-center border rounded-full text-lg hover:bg-gray-100 dark:text-slate-100"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    {/* Children */}
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold text-gray-700 dark:text-slate-100">
                                                Children
                                            </p>
                                            <p className="text-gray-400 dark:text-slate-400 text-sm">
                                                Ages 2–12
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setChildren(Math.max(0, children - 1))}
                                                className="w-8 h-8 flex items-center justify-center border rounded-full text-lg hover:bg-gray-100 dark:text-slate-100"
                                            >
                                                −
                                            </button>
                                            <span>{children}</span>
                                            <button
                                                onClick={() => setChildren(children + 1)}
                                                className="w-8 h-8 flex items-center justify-center border rounded-full text-lg hover:bg-gray-100 dark:text-slate-100"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>


                        {/* Botón buscar */}
                        <div className="flex md:justify-center md:items-center justify-center mt-2 md:mt-0">
                            <button
                                onClick={() => {
                                    onClose()
                                    apply()
                                    setGuests(totalGuests)

                                }}
                                id="applyFilters"
                                className="bg-orange-500 text-white w-[50%] md:w-auto px-6 py-3 rounded-xl text-sm hover:bg-orange-600 flex items-center justify-center gap-2"
                            >
                                <img
                                    id="buscar"
                                    className="h-4 "
                                    src="/search.svg"
                                    alt="buscar"
                                />
                                <img
                                    id="buscar2"
                                    className="h-4 hidden "
                                    src="/search2.svg"
                                    alt="buscar"
                                />
                                <span>Search</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
