import { createClient } from "@/lib/supabase/server";
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

export async function middleware(request) {
    const response = NextResponse.next({
        request:{
            headers:request.headers
        }
    })

    const supabase = await createClient();

    await supabase.auth.getUser();

    return response;
}

 export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.svg).*)"],
 }