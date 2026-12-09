"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { locationSchema,type LocationInput,type LocationOutput } from "@/lib/validation";
type Props = {
    onCreated: () => void
}
export function LocationCreateForm({onCreated}:Props){
    const [serverError,setServerError] = useState<string | null >(null)
    // 1. useForm で、register、handleSubmit、errors を受け取る
    //    型は <LocationInput, unknown, LocationOutput>、resolver に zodResolver(locationSchema)
    const {register,handleSubmit,reset,formState:{errors,isSubmitting}} = useForm<LocationInput,unknown,LocationOutput>({
        resolver:zodResolver(locationSchema)
    });
    // 2. 送信されたときの関数(dataに詰める)
    const onSubmit = async (data:LocationOutput) => {
        const res = await fetch("/api/locations",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                name:data.name,
                lng:String(data.lng),
                lat:String(data.lat)
            })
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
    // 3. return: form に onSubmit={handleSubmit(...)}、入力欄3つ(register)、エラー表示、ボタン
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="name">観測地名</label>
            <input {...register("name")} placeholder="名前" id="name" />
            {errors.name && <p>{errors.name.message}</p>}
            <label htmlFor="lat">緯度</label>
            <input {...register("lat")} placeholder="緯度" id="lat"/>
            {errors.lat && <p>{errors.lat.message}</p>}
            <label htmlFor="lng">経度</label>
            <input {...register("lng")} placeholder="経度" id="経度"/>
            {errors.lng && <p>{errors.lng.message}</p>}

            <button type="submit" disabled={isSubmitting}>登録</button>
        </form>
    );
}