"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { observationSchema,type ObservationInput,type ObservationOutput } from "@/lib/validation";
type Props = {
    locations:{id:string,name:string}[]
    onCreated: () => void
}

export function ObservationCreateForm({onCreated,locations}:Props){
    const [serverError,setServerError] = useState<string | null>(null);
    const {register,handleSubmit,reset,getValues,formState:{errors,isSubmitting}} = useForm<ObservationInput , unknown , ObservationOutput>({
        resolver:zodResolver(observationSchema),
    });

    const onSubmit = async(data:ObservationOutput) => {
        const raw = getValues()
        const res = await fetch("/api/observations",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(raw)
        });
        const json = await res.json();
        if(!res.ok){
            setServerError(json.error);
            return
        }
        setServerError(null);
        reset();
        onCreated();
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="locationId">観測地</label>
            <select id="locationId" {...register("locationId")}>
                <option value="">観測地の選択</option>
                {locations.map((l) => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                ))}
            </select>
            {errors.locationId && <p>{errors.locationId.message}</p>}
    
            <label htmlFor="observedAt">観測日時</label>
            <input id="observedAt" type="datetime-local" {...register("observedAt")} />
            {errors.observedAt && <p>{errors.observedAt.message}</p>}
    
            <label htmlFor="target">観測対象</label>
            <input id="target" type="text" placeholder="例)北極星" {...register("target")} />
            {errors.target && <p>{errors.target.message}</p>}
    
            <label htmlFor="cloudCover">雲量</label>
            <select id="cloudCover" {...register("cloudCover")}>
                <option value="">雲量の選択</option>
                <option value="MANY">多い</option>
                <option value="LITTLE">少し多い</option>
                <option value="NONE">なし</option>
            </select>
            {errors.cloudCover && <p>{errors.cloudCover.message}</p>}
    
            <label htmlFor="temp">気温</label>
            <input id="temp" type="number" placeholder="(任意)" {...register("temp")} />℃
            {errors.temp && <p>{errors.temp.message}</p>}
    
            <label htmlFor="memo">メモ</label>
            <textarea id="memo" placeholder="(任意)" {...register("memo")} />
            {errors.memo && <p>{errors.memo.message}</p>}
    
            {serverError && <p>{serverError}</p>}
            <button type="submit" disabled={isSubmitting}>登録</button>
        </form>
    );
}