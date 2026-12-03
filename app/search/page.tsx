// 1. import(prisma、requireUser)
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/authcheck";
// 2. 関数の引数で searchParams を受け取る(型も書く)
export default async function SearchPage({searchParams}:{searchParams:Promise<{q?:string | string[]}>}){//誰かがurlを&星とかにしてもエラーしないように配列も用意
    // 3. ログイン確認
    const user = await requireUser();
    // 4. searchParams を await して、q を安全な文字列にする
    const search = await searchParams;//urlのqを取得
    const q = typeof search.q === "string"?search.q.trim():"";
    // 5. findMany で絞る(userId は where の直下)
    const observations = await prisma.observation.findMany({
        where:{
            userId:user.id,
            ...(q && {OR:[
                {target:{contains:q,mode:"insensitive"}},
                {memo:{contains:q,mode:"insensitive"}},
                {location:{name:{contains:q,mode:"insensitive"}}}
            ]})//スプレッド構文はqに文字があるならqの文字を含むものを探す、なければuserIdのログをfindMany
        },
        include:{location:true}
    });
    // 6. return: フォーム、0件のとき、map で表示
    return(
        <div>
            <h1>検索</h1>
            <form method="get">
                <input type="text" name="q" defaultValue={q}/>
                <button type="submit">検索</button>
            </form>
            {observations.length === 0 && <p>見つかりませんでした</p>}
            {observations.map(ob => (
                <div key={ob.id}>
                    <p>{ob.target}</p>
                    <p>{ob.location.name}</p>
                    {ob.memo && <p>{ob.memo}</p>}
                </div>
            ))}

        </div>
    )
}
