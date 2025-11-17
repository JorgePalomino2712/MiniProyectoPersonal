import React from 'react'

export default function Filter({ city, guests }) {
    return (

        <div
            id="filtro"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg scale-90 flex flex-row items-center justify-between sm:items-center border-2 border-gray-300 rounded-2xl overflow-hidden p-2"
        >
            <p
                id="ciudades"
                type="text"
                className="text-gray-400 dark:text-slate-100 flex-1 p-2 text-sm outline-none border-r border-gray-300 min-w-0"
            >
                <span>{city || "Add location"}</span>
            </p>
            <p
                id="huespedes"
                type="text"
                className="text-gray-400 dark:text-slate-100 flex-1 p-2 text-sm outline-none border-r border-gray-300 min-w-0"
            >
                <span>{guests > 0 ? `${guests} guests` : "Add guests"}</span>
            </p>
            <button className="h-8 p-2 flex items-center justify-center cursor-pointer">
                <img
                    id="buscar"
                    className="h-full dark:hidden"
                    src="/search.svg"
                    alt="buscar"
                />
                <img
                    id="buscar2"
                    className="h-full hidden dark:block "
                    src="/search2.svg"
                    alt="buscar"
                />
            </button>
        </div>


    )
}
