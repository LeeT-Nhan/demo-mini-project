"use client"
import {useEffect, useState} from "react";
import {members} from "../api/member/data";

import Image from "next/image";
export default function About() {
    const [memberList, setMemberList] = useState(members);
    useEffect(() => {
        fetch("/api/member")
            .then((response) => response.json())
            .then((data) => setMemberList(data))
            .catch((error) => console.error("Error fetching members:", error));
    }, []);
    if(memberList.length === 0) {
        return <div>Loading...</div>;
    }
    const memberItems = memberList.map((member) => (
        <div key={member.id} className="flex flex-col items-center justify-center">
            <p className="text-base ">{member.name}</p>
            <Image src={member.image} alt={member.name} width={150} height={150} className="mt-4 rounded" />
            
        </div>
    ));
    return (
         <div className="w-200 px-4 py-16 m-auto flex flex-col items-center justify-center" >
                <h2 className="text-3xl tracking-widest font-normal">THE BAND</h2>
                <p className="text-base mt-6 opacity-60 italic">We love music</p>
                <p className="text-[15px] mt-6 text-justify leading-snug font-[500]" >We have created a fictional band website. Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                    veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                    irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
                    est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                    commodo consequat.</p>
                <div className="w-full mt-12 flex justify-around  items-center flex-wrap ">
                    {memberItems}
                </div>
        </div>
    )
}