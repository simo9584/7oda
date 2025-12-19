// Activity Logger - Helper functions to log activities throughout the app

interface LogActivityParams {
  userId?: string
  userEmail?: string
  action: string
  entityType?: string
  entityId?: string
  details?: string
  ipAddress?: string
}

export async function logActivity(params: LogActivityParams) {
  try {
    await fetch("/api/activity/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...params,
        createdAt: new Date(),
      }),
    })
  } catch (error) {
    console.error("Failed to log activity:", error)
  }
}

// Helper functions for common activities
export const ActivityLogger = {
  fileUpload: (userId: string, userEmail: string, fileId: string, fileName: string, ipAddress?: string) =>
    logActivity({
      userId,
      userEmail,
      action: "file_upload",
      entityType: "file",
      entityId: fileId,
      details: `تم رفع ملف جديد: ${fileName}`,
      ipAddress,
    }),

  fileDownload: (userId: string, userEmail: string, fileId: string, fileName: string, ipAddress?: string) =>
    logActivity({
      userId,
      userEmail,
      action: "file_download",
      entityType: "file",
      entityId: fileId,
      details: `تم تحميل ملف: ${fileName}`,
      ipAddress,
    }),

  fileApprove: (adminId: string, adminEmail: string, fileId: string, fileName: string, ipAddress?: string) =>
    logActivity({
      userId: adminId,
      userEmail: adminEmail,
      action: "file_approve",
      entityType: "file",
      entityId: fileId,
      details: `تم قبول ملف: ${fileName}`,
      ipAddress,
    }),

  fileReject: (adminId: string, adminEmail: string, fileId: string, fileName: string, reason?: string) =>
    logActivity({
      userId: adminId,
      userEmail: adminEmail,
      action: "file_reject",
      entityType: "file",
      entityId: fileId,
      details: `تم رفض ملف: ${fileName}${reason ? ` - السبب: ${reason}` : ""}`,
    }),

  userLogin: (userId: string, userEmail: string, ipAddress?: string) =>
    logActivity({
      userId,
      userEmail,
      action: "user_login",
      entityType: "user",
      entityId: userId,
      details: "تسجيل دخول ناجح",
      ipAddress,
    }),

  userRegister: (userId: string, userEmail: string, ipAddress?: string) =>
    logActivity({
      userId,
      userEmail,
      action: "user_register",
      entityType: "user",
      entityId: userId,
      details: "تسجيل مستخدم جديد",
      ipAddress,
    }),

  settingsUpdate: (adminId: string, adminEmail: string, settingType: string) =>
    logActivity({
      userId: adminId,
      userEmail: adminEmail,
      action: "settings_update",
      entityType: "settings",
      details: `تحديث الإعدادات: ${settingType}`,
    }),

  subjectCreate: (adminId: string, adminEmail: string, subjectId: string, subjectName: string) =>
    logActivity({
      userId: adminId,
      userEmail: adminEmail,
      action: "subject_create",
      entityType: "subject",
      entityId: subjectId,
      details: `إضافة مادة جديدة: ${subjectName}`,
    }),

  reviewCreate: (userId: string, userEmail: string, fileId: string, rating: number) =>
    logActivity({
      userId,
      userEmail,
      action: "review_create",
      entityType: "file",
      entityId: fileId,
      details: `إضافة مراجعة بتقييم ${rating} نجوم`,
    }),

  commentCreate: (userId: string, userEmail: string, fileId: string) =>
    logActivity({
      userId,
      userEmail,
      action: "comment_create",
      entityType: "file",
      entityId: fileId,
      details: "إضافة تعليق على ملف",
    }),
}
