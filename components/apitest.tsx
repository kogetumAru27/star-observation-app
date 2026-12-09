"use client";
import { CLOUD_COVER_LABEL } from "@/lib/cloudeCover";
type Location = {//apiテストページからprops
    id:string,
    name:string,
    lng:number,
    lat:number
}

type Observation = {//apiテストページからprops
    id:string,
    target:string,
    cloudCover: "MANY" | "LITTLE" |"NONE",
    memo:string | null,
    temp:number | null,
    observedAt:string,
    image:string | null,
    location:{name:string}
    
}
type Props1 = {
    locations:Location[]//受け取るものの型を指定している,
}
type Props2 = {
    observations:Observation[]
}
 
export function LocationComponents({locations}:Props1){
    return(
        <div>
            {locations.length === 0 && <p>観測地がないです</p>}
            {locations.map(lo => (
                <div key={lo.id}>
                    <p>{lo.name}</p>
                    <p>{lo.lat}</p>
                    <p>{lo.lng}</p>
                </div>
            ))}

        </div>
    )
}

export function ObservationComponents({observations}:Props2){
    return(
        <div>
            {observations.length === 0 && <p>記録がないです</p>}
            {observations.map(ob => (
                <div key={ob.id}>
                    <p>{ob.target}</p>
                    <p>{ob.observedAt}</p>
                    <p>{CLOUD_COVER_LABEL[ob.cloudCover]}</p>
                    {ob.temp && <p>{ob.temp}</p>}
                    {ob.memo && <p>{ob.memo}</p>}
                </div>
            ))}
        </div>
    )
}