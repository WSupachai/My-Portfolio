import { NextResponse } from "next/server"
import { prisma } from "@/src/lib/prisma"

// API สาธารณะ: หน้า public ใช้ดึงรายการ Skill (กรองตาม category ได้)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get("category")

  try {
    const skills = await prisma.skills.findMany({
      where: category ? { category } : undefined,
    })

    return NextResponse.json(skills)
  } catch (error) {
    console.error("Error fetching skills:", error)
    return NextResponse.json(
      { error: "Failed to fetch skills" },
      { status: 500 }
    )
  }
}
