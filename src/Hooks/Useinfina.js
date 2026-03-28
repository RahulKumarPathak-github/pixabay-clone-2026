import { useEffect } from "react";

import { ENV } from "../Config/env";

export const Useinfina = (callback , dependencies ) =>{

    useEffect(()=>{

        const handleScroll = () =>{
            const scrollTop = window.pageYOffset || document.documentElement.scrollTo
            const scrollHieght = document.documentElement.scrollHeight 
            const clientHeight = window.innerHeight

            if(scrollTop + clientHeight >= scrollHieght - ENV.SCROLL_THRESHOLD){
                callback();
            }
        }

        window.addEventListener('scroll', handleScroll,{passive:true});

        return () => window.removeEventListener('scroll',handleScroll)
    },dependencies)
}