import { prisma } from "@/lib/prisma";
import ObservationForm from "@/components/starobservation";
import { requireUser } from "@/lib/authcheck";

export default async function FormPage(){
    const user = await requireUser();
    const locations = await prisma.location.findMany({
        where:{userId:user.id},
        select:{id:true,name:true}
    });
    return <ObservationForm locations={locations}/>
}