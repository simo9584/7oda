import { AdminsList } from "@/components/admin/admins-list"

export default function AdminsPage() {
  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">إدارة المشرفين</h1>
        <p className="mt-1 text-sm text-muted-foreground md:text-base">إضافة وإدارة حسابات المشرفين والصلاحيات</p>
      </div>

      <AdminsList />
    </div>
  )
}
