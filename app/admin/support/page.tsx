import { db } from "@/lib/database"
import { SupportTicketCard } from "@/components/admin/support-ticket-card"

export default async function AdminSupportPage() {
  const tickets = await db.getTickets()
  const openTickets = tickets.filter((t) => t.status === "open" || t.status === "in-progress")
  const closedTickets = tickets.filter((t) => t.status === "resolved" || t.status === "closed")

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">رسائل الدعم الفني</h1>
        <p className="mt-1 text-sm text-muted-foreground md:text-base">إدارة والرد على رسائل المستخدمين</p>
      </div>

      <div className="grid gap-6 md:gap-8">
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground md:text-xl">
            الرسائل المفتوحة ({openTickets.length})
          </h2>
          {openTickets.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-8 text-center md:p-12">
              <p className="text-muted-foreground">لا توجد رسائل مفتوحة حالياً</p>
            </div>
          ) : (
            <div className="grid gap-4 md:gap-6">
              {openTickets.map((ticket) => (
                <SupportTicketCard key={ticket.id} ticket={ticket} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold text-muted-foreground md:text-xl">
            الرسائل المغلقة ({closedTickets.length})
          </h2>
          {closedTickets.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-6 text-center opacity-60 md:p-8">
              <p className="text-sm text-muted-foreground">لا توجد رسائل مغلقة</p>
            </div>
          ) : (
            <div className="grid gap-4 md:gap-6">
              {closedTickets.map((ticket) => (
                <SupportTicketCard key={ticket.id} ticket={ticket} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
