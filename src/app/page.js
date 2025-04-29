"use client"
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import Link from "next/link";
import {SignIn, UserButton,useUser} from "@clerk/nextjs"
import { useMutation } from "convex/react";
import { useEffect } from "react";
import { api } from "../../convex/_generated/api";

export default function Home() {

  const {user} = useUser();
  const createUser=useMutation(api.user.createUser);

  useEffect(()=>{
   user&&CheckUser();
  },[user])

  const CheckUser=async()=>{
    const result=await createUser({
      email:user?.primaryEmailAddress?.emailAddress,
      imageUrl:user?.imageUrl,
      userName:user?.fullName
    });


  }

  return (
<>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <SignIn />
    </div>
</>
  );
}
