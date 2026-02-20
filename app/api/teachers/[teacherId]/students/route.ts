import { students } from "@/dataset.json";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      teacherId: number;
    }>;
  },
) {
  const { teacherId } = await params;

  const data = students.filter((s) => s.teacherId == teacherId);

  return NextResponse.json({
    students: data,
  });
}
