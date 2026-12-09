"use client";
import { useState,useEffect } from "react";
import { LocationComponents,ObservationComponents } from "@/components/apitest";
import { ObservationCreateForm } from "@/components/ObservationCreateForm";
import { LocationCreateForm } from "@/components/LocationCreateForm";
type Location = {//apiに書いた方に合わせる
    id:string,
    name:string,
    lng:number,
    lat:number
}

type Observation = {//apiに書いた型に合わせる
    id:string,
    target:string,
    cloudCover: "MANY" | "LITTLE" |"NONE",
    memo:string | null,
    temp:number | null,
    observedAt:string,
    image:string | null,
    location:{name:string}
    
}

export default function ApitestPage(){
    const [location,setLocation] = useState<Location[]>([]);
    const [observation,setObservation] = useState<Observation[]>([]);
    //ここからfetchでデータ取得
    const load = async() => {
        const [res1,res2] = await Promise.all([
            fetch("/api/locations"),
            fetch("/api/observations"),
        ]);
        setLocation(await res1.json());
        setObservation(await res2.json());
    }
    useEffect(() => {
        load();
    },[])
    
    return(
        <div>
            <LocationComponents locations={location}/>
            <ObservationComponents observations={observation}/>
            <ObservationCreateForm locations={location} onCreated={load}/>
            <LocationCreateForm onCreated={load}/>
        </div>
    )


}