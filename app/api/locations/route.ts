import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { locationSchema } from "@/lib/validation";
export async function GET(){
// 1. ログイン確認(未ログインは 401)
const session = await auth();
const userId = session?.user?.id;
if(!userId){
    return Response.json({error:"ログインが必要です"},{status:401})
}
// 2. userId で絞って findMany(select で id, name, lat, lng だけ)
const locations = await prisma.location.findMany({
    where:{userId},
    select:{
        id:true,
        name:true,
        lat:true,
        lng:true
    },
    orderBy:{createdAt:"desc"}
})
// 3. Response.json で返す
 return Response.json(locations)
}

export async function POST(req:Request){
    //1.ログイン確認
    const session = await auth();
    const userId = session?.user?.id;
    if(!userId){
        return Response.json({error:"ログインが必要です"},{status:401})
    }
    //2.送られてきた中身を確認
    const body = await req.json();

    //3.zod検証
    const parsed = locationSchema.safeParse(body);
    if(!parsed.success){
        return Response.json({error:parsed.error.issues[0].message},{status:400});
    }

    //4.保存（idはセッションから）
    const location = await prisma.location.create({
        data:{
            name:parsed.data.name,
            lat: parsed.data.lat,
            lng: parsed.data.lng,
            userId:userId
        },
        select:{id:true,name:true,lat:true,lng:true}
    });
     // 5. 作ったものを返す(201 = 作成できた)
    return Response.json(location,{status:201})
}

