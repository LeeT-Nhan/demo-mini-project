"use client";

import { useEffect, useState } from "react";
import { Slider } from "../api/sliders/data";
export default function Banner() {
    const [sliders, setSliders] = useState<Slider[]>([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    useEffect(() => {
        fetch("/api/sliders")
            .then((response) => response.json())
            .then((data) => setSliders(data))
            .catch((error) => console.error("Error fetching sliders:", error));
    }, []);
    useEffect(() => {
        if(sliders.length == 0) return;
        const timer = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % sliders.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [sliders]);
    if(sliders.length === 0) {
        return <div>Loading...</div>;
    }
    return (
        <div id="slider" 
            className="relative w-full h-[780px] overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: `url(${sliders[currentSlide].image})` }}>
            <div  className="absolute bottom-0  w-full p-8 text-white flex flex-col items-center justify-end mb-6">
                <h2 className="text-3xl">{sliders[currentSlide].title}</h2>   
                <p className="text-xl mt-6 font-bold">{sliders[currentSlide].description}</p>
            </div> 
        </div>
    );
}