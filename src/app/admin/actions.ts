// app/admin/actions.ts
'use server'
import { prisma } from "@/src/lib/prisma"
import { revalidatePath } from 'next/cache'
import { createClient } from '@/src/utils/supabase/server'

// ผลลัพธ์ที่ส่งกลับไปให้หน้าบ้านรู้ว่าสำเร็จหรือไม่
export type ActionResult = { success: boolean; message: string }

const STORAGE_BUCKET = 'project-images'

class UnauthorizedError extends Error {}

// ตรวจว่า login แล้ว ก่อนให้แก้ไขข้อมูล
// Server Action เป็น endpoint ที่ใครก็ส่ง POST มาเรียกได้ การเช็คใน admin/layout.tsx จึงกันไม่ได้
// คืนค่า Supabase client ที่มี session ของ user ไว้ใช้กับ Storage ต่อ
async function requireUser() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        throw new UnauthorizedError('Unauthorized')
    }
    return supabase
}

// แปลง error เป็นข้อความที่แสดงให้ผู้ใช้ได้
function toErrorResult(error: unknown, fallback: string): ActionResult {
    if (error instanceof UnauthorizedError) {
        return { success: false, message: 'กรุณาเข้าสู่ระบบก่อน' }
    }
    return { success: false, message: fallback }
}

// หน้า / ถูก redirect ไป /public จึงต้อง revalidate หน้าที่แสดงข้อมูลจริง
function revalidateContent() {
    revalidatePath('/public')
    revalidatePath('/admin')
}

// ---------- ตรวจสอบ input ----------

type SkillInput = { name: string; category: string; proficiency: number }

// ต้องตรงกับตัวเลือกในฟอร์ม AddSkills / EditSkill
const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Framework', 'ORM']

function parseSkill(formData: FormData): SkillInput | string {
    const name = String(formData.get('name') ?? '').trim()
    const category = String(formData.get('category') ?? '').trim()
    const proficiency = Number(formData.get('proficiency'))

    if (!name) return 'กรุณากรอกชื่อ Skill'
    if (!SKILL_CATEGORIES.includes(category)) return 'หมวดหมู่ไม่ถูกต้อง'
    if (!Number.isInteger(proficiency) || proficiency < 0 || proficiency > 100) {
        return 'ระดับความชำนาญต้องเป็นตัวเลข 0–100'
    }
    return { name, category, proficiency }
}

function isValidId(id: unknown): id is number {
    return Number.isInteger(id) && (id as number) > 0
}

// คืน URL ที่ trim แล้ว, null ถ้าว่าง หรือ undefined ถ้าไม่ใช่ http(s)
function parseUrl(value: string): string | null | undefined {
    const trimmed = value.trim()
    if (!trimmed) return null
    try {
        const url = new URL(trimmed)
        return url.protocol === 'http:' || url.protocol === 'https:' ? trimmed : undefined
    } catch {
        return undefined
    }
}

// กำหนด Type ของข้อมูลที่จะรับเข้ามา
interface ProjectInput {
    title: string
    description: string
    techStack: string // รับมาเป็น string "React, Next, Node" แล้วค่อยตัดคำ
    liveUrl: string
    githubUrl: string
    imageUrl: string
}

type ParsedProject = {
    title: string
    description: string | null
    techStack: string[]
    liveUrl: string | null
    githubUrl: string | null
    imageUrl: string | null
}

function parseProject(data: ProjectInput): ParsedProject | string {
    const title = String(data.title ?? '').trim()
    if (!title) return 'กรุณากรอกชื่อโปรเจค'

    const liveUrl = parseUrl(String(data.liveUrl ?? ''))
    const githubUrl = parseUrl(String(data.githubUrl ?? ''))
    const imageUrl = parseUrl(String(data.imageUrl ?? ''))
    if (liveUrl === undefined) return 'Live URL ต้องขึ้นต้นด้วย http:// หรือ https://'
    if (githubUrl === undefined) return 'GitHub URL ต้องขึ้นต้นด้วย http:// หรือ https://'
    if (imageUrl === undefined) return 'URL รูปภาพไม่ถูกต้อง'

    const techStack = String(data.techStack ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0)

    return {
        title,
        description: String(data.description ?? '').trim() || null,
        techStack,
        liveUrl,
        githubUrl,
        imageUrl,
    }
}

// ดึงชื่อไฟล์ใน bucket จาก public URL
// URL ตัวอย่าง: .../storage/v1/object/public/project-images/17655...-name.png
function storageFileName(imageUrl: string): string | null {
    const marker = `/${STORAGE_BUCKET}/`
    if (!imageUrl.includes(marker)) return null
    const fileName = imageUrl.split(marker).pop()
    // decodeURIComponent ช่วยแก้ชื่อไฟล์ที่มีภาษาไทยหรือเว้นวรรค (ที่ถูกแปลงเป็น %20)
    return fileName ? decodeURIComponent(fileName) : null
}

// ---------- Skills ----------

export async function addSkills(formData: FormData): Promise<ActionResult> {
    try {
        await requireUser()
        const input = parseSkill(formData)
        if (typeof input === 'string') return { success: false, message: input }

        await prisma.skills.create({ data: input })

        revalidateContent()
        return { success: true, message: 'เพิ่ม Skill เรียบร้อย' }
    } catch (error) {
        console.error('Error adding skill:', error)
        return toErrorResult(error, 'เพิ่ม Skill ไม่สำเร็จ')
    }
}

// ใช้เป็น form action โดยตรง จึงคืนค่า void
export async function deleteSkill(id: number): Promise<void> {
    try {
        await requireUser()
        if (!isValidId(id)) return

        await prisma.skills.delete({ where: { id } })
        revalidateContent()
    } catch (error) {
        console.error('Error deleting skill:', error)
    }
}

export async function updateSkill(id: number, formData: FormData): Promise<ActionResult> {
    try {
        await requireUser()
        if (!isValidId(id)) return { success: false, message: 'ไม่พบ Skill' }

        const input = parseSkill(formData)
        if (typeof input === 'string') return { success: false, message: input }

        await prisma.skills.update({ where: { id }, data: input })

        revalidateContent()
        return { success: true, message: 'แก้ไข Skill เรียบร้อย' }
    } catch (error) {
        console.error('Error updating skill:', error)
        return toErrorResult(error, 'แก้ไข Skill ไม่สำเร็จ')
    }
}

// ---------- Projects ----------

export async function createProject(data: ProjectInput): Promise<ActionResult> {
    try {
        await requireUser()
        const input = parseProject(data)
        if (typeof input === 'string') return { success: false, message: input }

        await prisma.project.create({ data: input })

        revalidateContent()
        return { success: true, message: 'เพิ่มโปรเจคเรียบร้อยแล้ว!' }
    } catch (error) {
        console.error('Error creating project:', error)
        return toErrorResult(error, 'เกิดข้อผิดพลาดในการบันทึกข้อมูล')
    }
}

export async function deleteProject(id: number): Promise<ActionResult> {
    try {
        const supabase = await requireUser()
        if (!isValidId(id)) return { success: false, message: 'ไม่พบโปรเจคที่ต้องการลบ' }

        const project = await prisma.project.findUnique({ where: { id } })
        if (!project) {
            return { success: false, message: 'ไม่พบโปรเจคที่ต้องการลบ' }
        }

        // 1. ลบข้อมูลใน Database ก่อน (ถ้าลบไม่ได้ รูปจะยังอยู่ ไม่เกิดลิงก์รูปเสีย)
        await prisma.project.delete({ where: { id } })

        // 2. ลบรูปใน Storage (ถ้าลบไม่สำเร็จ แค่ log ไว้ ข้อมูลใน DB ถูกลบแล้ว)
        const fileName = project.imageUrl ? storageFileName(project.imageUrl) : null
        if (fileName) {
            const { error: storageError } = await supabase.storage
                .from(STORAGE_BUCKET)
                .remove([fileName])
            if (storageError) {
                console.error('Warning: Failed to delete image from storage', storageError)
            }
        }

        revalidateContent()
        return { success: true, message: 'ลบโปรเจคเรียบร้อย' }
    } catch (error) {
        console.error('Delete Error:', error)
        return toErrorResult(error, 'ลบโปรเจคไม่สำเร็จ')
    }
}

interface UpdateProjectInput extends ProjectInput {
    id: number
}

export async function updateProject(data: UpdateProjectInput): Promise<ActionResult> {
    try {
        const supabase = await requireUser()
        if (!isValidId(data.id)) return { success: false, message: 'ไม่พบโปรเจค' }

        const input = parseProject(data)
        if (typeof input === 'string') return { success: false, message: input }

        // 1. ดึงข้อมูลเดิมมาเช็คก่อน (เพื่อจัดการรูปภาพ)
        const oldProject = await prisma.project.findUnique({ where: { id: data.id } })
        if (!oldProject) return { success: false, message: 'ไม่พบโปรเจค' }

        // 2. อัปเดตข้อมูลใน DB
        await prisma.project.update({ where: { id: data.id }, data: input })

        // 3. ถ้าเปลี่ยนรูป ลบรูปเก่าออกจาก Storage เพื่อประหยัดพื้นที่
        if (input.imageUrl && oldProject.imageUrl && input.imageUrl !== oldProject.imageUrl) {
            const oldFileName = storageFileName(oldProject.imageUrl)
            if (oldFileName) {
                const { error: storageError } = await supabase.storage
                    .from(STORAGE_BUCKET)
                    .remove([oldFileName])
                if (storageError) {
                    console.error('Warning: Failed to delete old image', storageError)
                }
            }
        }

        revalidateContent()
        return { success: true, message: 'แก้ไขข้อมูลเรียบร้อย!' }
    } catch (error) {
        console.error('Update Error:', error)
        return toErrorResult(error, 'เกิดข้อผิดพลาดในการแก้ไข')
    }
}
