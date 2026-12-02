"use client";
import { starObservation } from "@/actions/observation";
import { useActionState,useEffect } from "react";
import { useRouter } from "next/navigation";
type State = {success?:boolean,error?:string}
type LocationProps = {
    locations:{id:string,name:string}[]
}
const CLOUD_COVER_OPTION = [
    {id:1,value:"MANY",label:"多い"},
    {id:2,value:"LITTLE",label:"少し多い"},
    {id:3,value:"NONE",label:"なし"}
]
export default  function ObservationForm({locations}:LocationProps){
    const [state,formaction] = useActionState(
        async(_:State | null,formData:FormData) => {
            return await starObservation(formData)
        },null
    );
    const router = useRouter();
    useEffect(() => {
        if(state?.success){
            router.push("/")
        }
    },[state,router])
    return(
        <div>
        <h1>ログの作成</h1>
        <form action={formaction}>
            <label htmlFor="locationId">観測地</label>
            <select name="locationId" id="locationId">
                <option value="">観測地の選択</option>
                {locations.map(l => (
                    <option value={l.id} key={l.id}>
                        {l.name}
                    </option>
                ))}
            </select>
            <label htmlFor="observedAt">観測日</label>
            <input type="datetime-local" name="observedAt" id="observedAt"/>
            <label htmlFor="target">観測対象</label>
            <input type="text" id="target" name="target" placeholder="例）北極星"/>
            <label htmlFor="cloudCover">雲量</label>
            <select name="cloudCover" id="cloudCover">
                <option value="">雲量の選択</option>
                {CLOUD_COVER_OPTION.map((c) => (
                    <option value={c.value} key={c.id}>{c.label}</option>
                ))}
            </select>
            <label htmlFor="temp">気温</label>
            <input type="number" placeholder="気温(任意)" id="temp" name="temp" />
            <label htmlFor="memo">コメント</label>
            <textarea id="memo" placeholder="メモ(任意)" name="memo"/>
            {state?.error && <p>{state.error}</p>}
            <button type="submit">投稿</button>
        </form>
        </div>
    )
}