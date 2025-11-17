import React from 'react'

export default function Cards({ stay }) {
    return (
        <div className="max-w-sm transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1">
            <img
                src={stay.photo}
                alt={stay.title}
                className="w-full h-56 rounded-2xl object-cover"
            />

            <div className="p-3">
                <div className="flex justify-between">
                    {stay.superHost && (
                        <h3 className="text-xs border rounded-2xl p-1 font-bold">SUPERHOST</h3>
                    )}
                    <h5 className="tracking-tight font-normal text-gray-400 dark:text-slate-500 text-xs">
                        {stay.type} · {stay.beds ?? "--"} beds
                    </h5>
                    <div className="flex items-center">
                        <img className='h-4' src="/star.svg" alt="" /> <p className="ml-1">{stay.rating}</p>
                    </div>
                </div>

                <p className="font-normal text-black dark:text-slate-100 text-sm">
                    {stay.title}
                </p>
                <p>City: {stay.city}</p>
                <p className="text-black dark:text-slate-300 text-sm">
                    Max Guests: {stay.maxGuests}
                </p>
            </div>
        </div>
    );
}
