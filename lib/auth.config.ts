import type { NextAuthConfig } from "next-auth";
export const authConfig:NextAuthConfig = {
    providers:[],
    session:{
        strategy:"jwt",
        maxAge:60 * 60 * 24 * 3
    },
    callbacks:{
        async jwt({token,user}){
            if(user){
                token.id = user.id as string
            }
            return token
        },
        async session({session,token}){
            if(session.user){
                session.user.id = token.id as string;
            }
            return session;
        }
    }
}