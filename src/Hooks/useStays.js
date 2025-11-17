import React from 'react'
import { useState, useEffect } from "react";
import { stays } from "../Data/stays.js";

export default function useStays() {
    const [data, setData] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadStays = () => {
        setLoading(true);
        setTimeout(() => {
            setData(stays);
            setFiltered(stays);
            setLoading(false);
        }, 1500);
    };

    const filterStays = (city, guests) => {
        setLoading(true);
        setTimeout(() => {
            const result = data.filter((stay) => {
                const matchCity = city
                    ? stay.city.toLowerCase().includes(city.toLowerCase())
                    : true;
                const matchGuest = guests ? stay.maxGuests >= guests : true;
                return matchCity && matchGuest;
            });

            setFiltered(result);
            setLoading(false);
        }, 1000);
    };

    useEffect(() => {
        loadStays();
    }, []);

    return { data, filtered, loading, filterStays, loadStays };
}

