import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import Image from "next/image";

const Home = async () => {

  const supabase = await createClient();
  const {data:{user}} = await supabase.auth.getUser();
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <form action="/auth/logout" method="post">
        <Button>Logout</Button>
      </form>
      {JSON.stringify(user, null, 2)}
    </div>
  );
}

export default Home;