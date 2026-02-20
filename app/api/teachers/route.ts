import { teachers, students } from "@/dataset.json";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      teachers,
      message: "All Teachers Found Successfully",
    },
    { status: 200 },
  );
}
