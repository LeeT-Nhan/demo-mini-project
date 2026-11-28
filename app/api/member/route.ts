import { NextResponse } from "next/server";
import {members} from "./data";
export async function GET() {
    return NextResponse.json(members);
}
export async function POST(request: Request) {
    try {
        const newMember = await request.json();
        if( !newMember.name || !newMember.image) {
            return NextResponse.json({ message: "Thiếu thông tin" }, { status: 400 });
        }
        const lastMember = members[members.length - 1];
        if( lastMember ) {
            newMember.id = lastMember.id + 1;
        }
        else {
            newMember.id = 1;
        }
        members.push(newMember);
        return NextResponse.json(newMember, { status: 201 });
    }
    catch  {
        return NextResponse.json({ message: "Lỗi khi thêm member" }, { status: 500 });
    }
} 
export async function DELETE(request: Request) {
    try {
        const { id } = await request.json();
        const index = members.findIndex(member => member.id === id);
        if( index === -1 ) {
            return NextResponse.json({ message: "Member không tồn tại" }, { status: 404 });
        }
        members.splice(index, 1);
        return NextResponse.json({ message: "Member đã được xóa" });
    }
    catch  {
        return NextResponse.json({ message: "Lỗi khi xóa member" }, { status: 500 });
    }
} 