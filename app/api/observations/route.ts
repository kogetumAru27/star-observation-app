import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { observationSchema } from "@/lib/validation";
export async function GET(){
// 1. ログイン確認(未ログインは 401 の JSON を返す)
const session = await auth();
if(!session?.user?.id){
    return Response.json({error:"ログインが必要です"},{status:401})
}
// 2. userId で絞って findMany
const observations = await prisma.observation.findMany({
    where:{userId:session.user.id},
    select:{
        id:true,
        target:true,
        cloudCover:true,
        temp:true,
        observedAt:true,
        memo:true,
        image:true,
        location:{
            select:{name:true}
        },
    },
    orderBy:{observedAt:"desc"}
});
// 3. Response.json(結果) で返す
 return Response.json(observations)
}

export async function POST(req:Request){
    //1.ログイン確認
    const session = await auth();
    const userId = session?.user?.id;
    if(!userId){
        return Response.json({error:"ログインしてください"},{status:401})
    }
    //2.送られてきた中身を確認
    const body = await req.json();
    //3.zod検証
    const parsed = observationSchema.safeParse(body);
    if(!parsed.success){
        return Response.json({error:parsed.error.issues[0].message},{status:400})
    }
    const location = await prisma.location.findFirst({
        where:{
            userId:userId,
            id:parsed.data.locationId
        }
    });
    if(!location){
        return Response.json({error:"観測地が見つかりません"},{status:400})
    }
    //4.保存（idはセッションから）
    const observation = await prisma.observation.create({
        data:{
            target:parsed.data.target,
            observedAt:parsed.data.observedAt,
            cloudCover:parsed.data.cloudCover,
            temp:parsed.data.temp,
            memo:parsed.data.memo,
            userId:userId,
            locationId:parsed.data.locationId
        },
        select:{target:true,id:true,location:{select:{name:true}},memo:true,cloudCover:true,temp:true,observedAt:true}
    })
    //5. 作ったものを返す(201 = 作成できた)
    return Response.json(observation,{status:201})
}
