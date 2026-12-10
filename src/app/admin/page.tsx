// src/app/admin/page.tsx

import ManageSkill from "@/src/components/admin/ManageSkill"
import ManageProject from "@/src/components/admin/ManageProject"
import { logout } from "@/src/app/login/action"
import { LogOut } from "lucide-react"

export default async function AdminPage() {
  return (
    <div>
      <div className="flex justify-end bg-gray-50 px-8 pt-6">
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            <LogOut size={16} />
            ออกจากระบบ
          </button>
        </form>
      </div>
      <ManageProject />
      <ManageSkill />
    </div>
  );
}
