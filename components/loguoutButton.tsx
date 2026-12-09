import { requireUser } from "@/lib/authcheck";
import { logOutAction } from "@/actions/login";
export default async function LogoutButton(){
    const user = await requireUser();
    return(
        <div>
            {user && (
                <div className="flex justify-end p-4">
                <form action={logOutAction}>
                    <button type="submit" className="border border-gray-300 rounded-lg hover:bg-gray-50 transition px-4 py-2 text-sm text-gray-600">ログアウト</button>
                </form>
            </div>
            )}
        </div>
    )
}
