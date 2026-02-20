import { students } from "@/dataset.json";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      students,
      message: "All students retrieved successfully",
    },
    { status: 200 },
  );
}
