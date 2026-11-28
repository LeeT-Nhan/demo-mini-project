import { NextResponse } from "next/server";
import { sliders } from "./data";
export async function GET() {
    return NextResponse.json(sliders);
}
export async function POST(request: Request) {
    try {
        const newSlider = await request.json();
        if( !newSlider.image || !newSlider.title || !newSlider.description) {
            return NextResponse.json({ message: "Thiếu thông tin" }, { status: 400 });
        }
        const lastSlider = sliders[sliders.length - 1];
        if( lastSlider ) {
            newSlider.id = lastSlider.id + 1;
        }
        else {
            newSlider.id = 1;
        }
        sliders.push(newSlider);
        return NextResponse.json(newSlider, { status: 201 });
    }catch  {
        return NextResponse.json({ message: "Lỗi khi thêm slider" }, { status: 500 });
    }
}
export async function DELETE(request: Request) {
    try {
        const { id } = await request.json();
        const index = sliders.findIndex(slider => slider.id === id);
        if (index === -1) {
            return NextResponse.json({ message: "Slider không tồn tại" }, { status: 404 });
        }
        sliders.splice(index, 1);
        return NextResponse.json({ message: "Slider đã được xóa" }, { status: 200 });
    }catch {
        return NextResponse.json({ message: "Lỗi khi xóa slider" }, { status: 500 });
    }
}