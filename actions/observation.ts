"use server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/authcheck";
import { observationSchema } from "@/lib/validation";
import { revalidatePath } from "next/cache";
export async function starObservation(formData:FormData){
//1,ログイン確認userIdを使えるようにする.
    const user = await requireUser();
//2. formData から受け取る: locationId(観測地どこの観測地か), observedAt, target, cloudCover, temp(任意), memo(任意)後々画像も入れる
    const raw = {
        locationId: formData.get("locationId"),
        observedAt: formData.get("observedAt"),
        target: formData.get("target"),
        cloudCover: formData.get("cloudCover"),
        temp: formData.get("temp"),
        memo: formData.get("memo"),
    }
//3.zod確認
    const parsed = observationSchema.safeParse(raw);
    if(!parsed.success){
        return {success:false,error:parsed.error.issues[0].message}
    }
// 4. 観測地の有無確認、その観測値を自分が登録したかの確認
    const location = await prisma.location.findFirst({
        where:{id:parsed.data.locationId,userId:user.id}
    })
    if(!location){
        return {success:false,error:"観測地が見つかりません"}
    }

//5.prisma保存
    try{
        await prisma.observation.create({
            data:{
                locationId:parsed.data.locationId,
                observedAt:parsed.data.observedAt,
                target:parsed.data.target,
                cloudCover:parsed.data.cloudCover,
                temp:parsed.data.temp,
                memo:parsed.data.memo,
                userId:user.id
            }
        });
        revalidatePath("/");
        return {success:true}

    }catch(error){
        console.log("ここがエラー",error);
        return {success:false,error:"ログの作成ができませんでした"}
    }
}