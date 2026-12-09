import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/authcheck";
import Link from "next/link";
import { CLOUD_COVER_LABEL } from "@/lib/cloudeCover";
import LogoutButton from "@/components/loguoutButton";
export default async function Home(){
  //1,ログイン確認
  const user = await requireUser();
  //ログの一覧を表示
  const obeservation_star = await prisma.observation.findMany({
    where:{userId:user.id},
    include:{location:true}
    
  })
  return(
    <div>
      <h1>観測記録</h1>
      {obeservation_star.length === 0 && <p>観測記録がありません</p>}
      {obeservation_star.map((st) => (
        <div key={st.id}>
          <p>観測地:{st.location.name}</p>
          <p>観測対象:{st.target}</p>
          <p>雲量:{CLOUD_COVER_LABEL[st.cloudCover]}</p>
          {st.memo && <p>{st.memo}</p>}
          {st.temp !== null && <p>{st.temp}℃</p>}
        </div>
      ))}
     <Link href={"/createLog"}>記録の作成はこちらから</Link>
      <LogoutButton/>
    </div>
  )
  
}