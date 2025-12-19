// Mock Database Layer - Easily replaceable with real database later
// This structure makes it simple to swap with Supabase/Neon

import type {
  Subject,
  File,
  Rating,
  Admin,
  Stats,
  FileStatus,
  SupportTicket,
  TicketStatus,
  Notification,
  Comment,
  Bookmark,
  Achievement,
  UserPoints,
  UserAchievement,
  AchievementType,
  StudyGroup,
  GroupMember,
  GroupMessage,
  GroupFile,
  EmailVerification,
  User,
} from "./types"
import { generateSecureId } from "./security"

const STORAGE_CONFIG = {
  MAX_TOTAL_SIZE: 10 * 1024 * 1024 * 1024, // 10GB total storage limit
  WARNING_THRESHOLD: 0.8, // Warn at 80% capacity
  CRITICAL_THRESHOLD: 0.95, // Critical at 95% capacity
  MAX_FILE_SIZE: 50 * 1024 * 1024, // 50MB per file
}

export interface StorageStats {
  totalSize: number
  maxSize: number
  usagePercentage: number
  filesCount: number
  warningLevel: "normal" | "warning" | "critical"
  remainingSpace: number
}

// Mock data storage (in production, this would be replaced with actual DB calls)
class Database {
  private subjects: Subject[] = []
  private files: File[] = []
  private ratings: Rating[] = []
  private admins: Admin[] = []
  private tickets: SupportTicket[] = []
  private settings: { theme: string } = { theme: "holographic-soft" } // Updated default theme

  private notifications: Notification[] = []
  private comments: Comment[] = []
  private bookmarks: Bookmark[] = []
  private achievements: Achievement[] = []
  private userPoints: UserPoints[] = []
  private userAchievements: UserAchievement[] = []
  private studyGroups: StudyGroup[] = []
  private groupMembers: GroupMember[] = []
  private groupMessages: GroupMessage[] = []
  private groupFiles: GroupFile[] = []
  private emailVerifications: EmailVerification[] = []
  private users: User[] = []

  constructor() {
    this.initializeMockData()
    this.initializeAchievements() // Initialize achievements
  }

  private initializeMockData() {
    // Initialize with 20+ subjects
    const subjectsList = [
      { name: "Calculus I", nameAr: "حساب التفاضل والتكامل 1", code: "MATH101", icon: "📐" },
      { name: "Physics I", nameAr: "فيزياء 1", code: "PHYS101", icon: "⚛️" },
      { name: "Programming I", nameAr: "برمجة 1", code: "CS101", icon: "💻" },
      { name: "Chemistry", nameAr: "كيمياء عامة", code: "CHEM101", icon: "🧪" },
      { name: "Linear Algebra", nameAr: "جبر خطي", code: "MATH102", icon: "📊" },
      { name: "Data Structures", nameAr: "هياكل البيانات", code: "CS201", icon: "🗂️" },
      { name: "Discrete Math", nameAr: "رياضيات منفصلة", code: "MATH201", icon: "🔢" },
      { name: "Database Systems", nameAr: "قواعد البيانات", code: "CS301", icon: "🗄️" },
      { name: "Algorithms", nameAr: "الخوارزميات", code: "CS202", icon: "🔄" },
      { name: "Operating Systems", nameAr: "نظم التشغيل", code: "CS302", icon: "🖥️" },
      { name: "Computer Networks", nameAr: "شبكات الحاسوب", code: "CS303", icon: "🌐" },
      { name: "Software Engineering", nameAr: "هندسة البرمجيات", code: "CS401", icon: "⚙️" },
      { name: "Artificial Intelligence", nameAr: "الذكاء الاصطناعي", code: "CS402", icon: "🤖" },
      { name: "Computer Architecture", nameAr: "معمارية الحاسوب", code: "CS203", icon: "🏗️" },
      { name: "Web Development", nameAr: "تطوير الويب", code: "CS304", icon: "🌍" },
      { name: "Mobile Development", nameAr: "تطوير التطبيقات", code: "CS305", icon: "📱" },
      { name: "Machine Learning", nameAr: "التعلم الآلي", code: "CS403", icon: "🧠" },
      { name: "Cybersecurity", nameAr: "الأمن السيبراني", code: "CS404", icon: "🔒" },
      { name: "Digital Logic", nameAr: "المنطق الرقمي", code: "CS102", icon: "🔌" },
      { name: "Statistics", nameAr: "الإحصاء", code: "MATH202", icon: "📈" },
      { name: "Probability", nameAr: "الاحتمالات", code: "MATH203", icon: "🎲" },
      { name: "Compiler Design", nameAr: "تصميم المترجمات", code: "CS405", icon: "📝" },
    ]

    this.subjects = subjectsList.map((s) => ({
      id: generateSecureId(),
      ...s,
      description: `مادة ${s.nameAr} - ${s.code}`,
      filesCount: 0,
      createdAt: new Date(),
    }))

    // Add sample files for demonstration
    this.addSampleFiles()
  }

  private addSampleFiles() {
    const sampleFiles = [
      {
        subjectId: this.subjects[0].id,
        title: "امتحان الميدترم 2023",
        description: "امتحان نصف الفصل الدراسي",
        fileType: "exam" as const,
        uploaderEmail: "student@university.edu",
        status: "approved" as FileStatus,
        downloadsCount: 45,
        ratingsAverage: 4.5,
        ratingsCount: 12,
        fileSize: 1024000, // Added fileSize for sample files
      },
      {
        subjectId: this.subjects[0].id,
        title: "تلخيص الشابتر الأول",
        description: "ملخص شامل للفصل الأول",
        fileType: "summary" as const,
        uploaderEmail: "helper@university.edu",
        status: "approved" as FileStatus,
        downloadsCount: 78,
        ratingsAverage: 4.8,
        ratingsCount: 23,
        fileSize: 2048000, // Added fileSize for sample files
      },
    ]

    this.files = sampleFiles.map((f) => ({
      id: generateSecureId(),
      ...f,
      fileUrl: "/sample.pdf",
      createdAt: new Date(),
      updatedAt: new Date(),
    }))

    // Update subjects file counts
    this.subjects[0].filesCount = 2
  }

  // Subject operations
  async getSubjects(): Promise<Subject[]> {
    return [...this.subjects]
  }

  async getSubjectById(id: string): Promise<Subject | null> {
    return this.subjects.find((s) => s.id === id) || null
  }

  async createSubject(data: Omit<Subject, "id" | "filesCount" | "createdAt">): Promise<Subject> {
    const newSubject: Subject = {
      id: generateSecureId(),
      ...data,
      filesCount: 0,
      createdAt: new Date(),
    }
    this.subjects.push(newSubject)
    return newSubject
  }

  async updateSubject(
    id: string,
    data: Partial<Omit<Subject, "id" | "filesCount" | "createdAt">>,
  ): Promise<Subject | null> {
    const subject = this.subjects.find((s) => s.id === id)
    if (!subject) return null

    Object.assign(subject, data)
    return subject
  }

  async deleteSubject(id: string): Promise<boolean> {
    const index = this.subjects.findIndex((s) => s.id === id)
    if (index === -1) return false

    // Check if subject has files
    const hasFiles = this.files.some((f) => f.subjectId === id)
    if (hasFiles) {
      throw new Error("لا يمكن حذف المادة لأنها تحتوي على ملفات")
    }

    this.subjects.splice(index, 1)
    return true
  }

  // File operations
  async getFiles(filters?: {
    subjectId?: string
    fileType?: string
    status?: FileStatus
    uploaderEmail?: string
  }): Promise<File[]> {
    let result = [...this.files]

    if (filters?.subjectId) {
      result = result.filter((f) => f.subjectId === filters.subjectId)
    }
    if (filters?.fileType) {
      result = result.filter((f) => f.fileType === filters.fileType)
    }
    if (filters?.status) {
      result = result.filter((f) => f.status === filters.status)
    }
    if (filters?.uploaderEmail) {
      result = result.filter((f) => f.uploaderEmail === filters.uploaderEmail)
    }

    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async getFileById(id: string): Promise<File | null> {
    return this.files.find((f) => f.id === id) || null
  }

  async createFile(
    data: Omit<File, "id" | "downloadsCount" | "ratingsAverage" | "ratingsCount" | "createdAt" | "updatedAt">,
  ): Promise<File> {
    const canUpload = await this.canUploadFile(data.fileSize)
    if (!canUpload.allowed) {
      throw new Error(canUpload.reason)
    }

    const newFile: File = {
      id: generateSecureId(),
      ...data,
      downloadsCount: 0,
      ratingsAverage: 0,
      ratingsCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.files.push(newFile)

    // Update subject file count
    const subject = this.subjects.find((s) => s.id === data.subjectId)
    if (subject) {
      subject.filesCount++
    }

    const userPoints = await this.getOrCreateUserPoints(data.uploaderEmail)
    userPoints.uploadsCount++

    return newFile
  }

  async updateFileStatus(
    id: string,
    status: FileStatus,
    adminNote?: string,
    reviewedBy?: string,
  ): Promise<File | null> {
    const file = this.files.find((f) => f.id === id)
    if (!file) return null

    file.status = status
    file.adminNote = adminNote
    file.reviewedBy = reviewedBy
    file.reviewedAt = new Date()
    file.updatedAt = new Date()

    if (status === "approved") {
      await this.createNotification({
        userId: file.uploaderEmail,
        type: "file_approved",
        title: "تم قبول ملفك",
        message: `تم قبول ملف "${file.title}" ونشره`,
        link: `/files/${id}`,
        read: false,
      })

      // Check achievements
      await this.checkAndAwardAchievements(file.uploaderEmail)

      // Add points for approved upload
      await this.addPoints(file.uploaderEmail, 5)
    } else if (status === "rejected") {
      await this.createNotification({
        userId: file.uploaderEmail,
        type: "file_rejected",
        title: "تم رفض ملفك",
        message: adminNote || `تم رفض ملف "${file.title}"`,
        link: `/upload`,
        read: false,
      })
    }

    return file
  }

  async incrementDownloads(id: string): Promise<void> {
    const file = this.files.find((f) => f.id === id)
    if (file) {
      file.downloadsCount++
    }
  }

  // Rating operations
  async addRating(fileId: string, rating: number, ipAddress: string): Promise<void> {
    // Check if IP already rated this file
    const existing = this.ratings.find((r) => r.fileId === fileId && r.ipAddress === ipAddress)

    if (existing) {
      throw new Error("لقد قمت بتقييم هذا الملف من قبل")
    }

    const newRating: Rating = {
      id: generateSecureId(),
      fileId,
      rating,
      ipAddress,
      createdAt: new Date(),
    }

    this.ratings.push(newRating)

    // Update file rating average
    const fileRatings = this.ratings.filter((r) => r.fileId === fileId)
    const file = this.files.find((f) => f.id === fileId)

    if (file) {
      const sum = fileRatings.reduce((acc, r) => acc + r.rating, 0)
      file.ratingsAverage = sum / fileRatings.length
      file.ratingsCount = fileRatings.length
    }
  }

  // Stats operations
  async getStats(): Promise<Stats> {
    const approvedFiles = this.files.filter((f) => f.status === "approved")
    const pendingFiles = this.files.filter((f) => f.status === "pending")
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    const filesThisWeek = this.files.filter((f) => f.createdAt > oneWeekAgo && f.status === "approved")

    const uniqueEmails = new Set(approvedFiles.map((f) => f.uploaderEmail))
    const totalDownloads = approvedFiles.reduce((sum, f) => sum + f.downloadsCount, 0)

    return {
      totalFiles: approvedFiles.length,
      totalDownloads,
      totalContributors: uniqueEmails.size,
      pendingFiles: pendingFiles.length,
      filesThisWeek: filesThisWeek.length,
    }
  }

  // Search functionality
  async searchFiles(query: string): Promise<File[]> {
    const lowerQuery = query.toLowerCase()
    return this.files.filter(
      (f) =>
        f.status === "approved" &&
        (f.title.toLowerCase().includes(lowerQuery) || f.description?.toLowerCase().includes(lowerQuery)),
    )
  }

  async createTicket(data: Omit<SupportTicket, "id" | "status" | "createdAt" | "updatedAt">): Promise<SupportTicket> {
    const newTicket: SupportTicket = {
      id: generateSecureId(),
      ...data,
      status: "open",
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.tickets.push(newTicket)
    return newTicket
  }

  async getTickets(status?: TicketStatus): Promise<SupportTicket[]> {
    let result = [...this.tickets]
    if (status) {
      result = result.filter((t) => t.status === status)
    }
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async getTicketById(id: string): Promise<SupportTicket | null> {
    return this.tickets.find((t) => t.id === id) || null
  }

  async updateTicket(
    id: string,
    data: Partial<Omit<SupportTicket, "id" | "createdAt">>,
  ): Promise<SupportTicket | null> {
    const ticket = this.tickets.find((t) => t.id === id)
    if (!ticket) return null

    Object.assign(ticket, data, { updatedAt: new Date() })
    return ticket
  }

  async getTopContributors(limit = 6): Promise<Array<{ email: string; filesCount: number; rank: number }>> {
    const approvedFiles = this.files.filter((f) => f.status === "approved")

    // Count files per email
    const contributorMap = new Map<string, number>()
    approvedFiles.forEach((file) => {
      const count = contributorMap.get(file.uploaderEmail) || 0
      contributorMap.set(file.uploaderEmail, count + 1)
    })

    // Sort by count and add rank
    const contributors = Array.from(contributorMap.entries())
      .map(([email, filesCount]) => ({ email, filesCount }))
      .sort((a, b) => b.filesCount - a.filesCount)
      .slice(0, limit)
      .map((contributor, index) => ({
        ...contributor,
        rank: index + 1,
      }))

    return contributors
  }

  // Theme management methods
  async getThemeSetting(): Promise<string> {
    return this.settings.theme
  }

  async updateThemeSetting(theme: string): Promise<void> {
    this.settings.theme = theme
  }

  // Storage monitoring methods
  async getStorageStats(): Promise<StorageStats> {
    const totalSize = this.files.reduce((sum, file) => sum + file.fileSize, 0)
    const usagePercentage = (totalSize / STORAGE_CONFIG.MAX_TOTAL_SIZE) * 100

    let warningLevel: "normal" | "warning" | "critical" = "normal"
    if (usagePercentage >= STORAGE_CONFIG.CRITICAL_THRESHOLD * 100) {
      warningLevel = "critical"
    } else if (usagePercentage >= STORAGE_CONFIG.WARNING_THRESHOLD * 100) {
      warningLevel = "warning"
    }

    return {
      totalSize,
      maxSize: STORAGE_CONFIG.MAX_TOTAL_SIZE,
      usagePercentage,
      filesCount: this.files.length,
      warningLevel,
      remainingSpace: STORAGE_CONFIG.MAX_TOTAL_SIZE - totalSize,
    }
  }

  async canUploadFile(fileSize: number): Promise<{ allowed: boolean; reason?: string }> {
    // Check individual file size
    if (fileSize > STORAGE_CONFIG.MAX_FILE_SIZE) {
      return {
        allowed: false,
        reason: `حجم الملف يتجاوز الحد الأقصى (${STORAGE_CONFIG.MAX_FILE_SIZE / (1024 * 1024)} ميجابايت)`,
      }
    }

    // Check total storage
    const stats = await this.getStorageStats()
    if (stats.totalSize + fileSize > STORAGE_CONFIG.MAX_TOTAL_SIZE) {
      return {
        allowed: false,
        reason: "مساحة التخزين ممتلئة. يرجى الاتصال بالمسؤول",
      }
    }

    return { allowed: true }
  }

  async cleanupOldFiles(count: number): Promise<number> {
    // Sort by downloads and ratings to keep useful files
    const sortedFiles = [...this.files].sort((a, b) => {
      const scoreA = a.downloadsCount + a.ratingsAverage * 10
      const scoreB = b.downloadsCount + b.ratingsAverage * 10
      return scoreA - scoreB
    })

    const filesToDelete = sortedFiles.slice(0, count)
    let deletedCount = 0

    for (const file of filesToDelete) {
      const index = this.files.findIndex((f) => f.id === file.id)
      if (index !== -1) {
        this.files.splice(index, 1)
        deletedCount++

        // Update subject file count
        const subject = this.subjects.find((s) => s.id === file.subjectId)
        if (subject) {
          subject.filesCount--
        }
      }
    }

    return deletedCount
  }

  async createNotification(data: Omit<Notification, "id" | "createdAt">): Promise<Notification> {
    const notification: Notification = {
      id: generateSecureId(),
      ...data,
      createdAt: new Date(),
    }
    this.notifications.push(notification)
    return notification
  }

  async getNotifications(userId: string, unreadOnly = false): Promise<Notification[]> {
    let result = this.notifications.filter((n) => n.userId === userId)
    if (unreadOnly) {
      result = result.filter((n) => !n.read)
    }
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async markNotificationAsRead(id: string): Promise<void> {
    const notification = this.notifications.find((n) => n.id === id)
    if (notification) {
      notification.read = true
    }
  }

  async markAllNotificationsAsRead(userId: string): Promise<void> {
    this.notifications.filter((n) => n.userId === userId).forEach((n) => (n.read = true))
  }

  async getUnreadNotificationsCount(userId: string): Promise<number> {
    return this.notifications.filter((n) => n.userId === userId && !n.read).length
  }

  async createComment(data: Omit<Comment, "id" | "createdAt" | "updatedAt">): Promise<Comment> {
    const comment: Comment = {
      id: generateSecureId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.comments.push(comment)

    // Create notification for file owner
    const file = await this.getFileById(data.fileId)
    if (file && file.uploaderEmail !== data.userEmail) {
      await this.createNotification({
        userId: file.uploaderEmail,
        type: "new_comment",
        title: "تعليق جديد",
        message: `علق ${data.userName || data.userEmail} على ملفك: ${file.title}`,
        link: `/files/${data.fileId}`,
        read: false,
      })
    }

    // Create notification for parent comment owner if reply
    if (data.parentId) {
      const parentComment = this.comments.find((c) => c.id === data.parentId)
      if (parentComment && parentComment.userEmail !== data.userEmail) {
        await this.createNotification({
          userId: parentComment.userEmail,
          type: "comment_reply",
          title: "رد على تعليقك",
          message: `رد ${data.userName || data.userEmail} على تعليقك`,
          link: `/files/${data.fileId}`,
          read: false,
        })
      }
    }

    return comment
  }

  async getCommentsByFileId(fileId: string): Promise<Comment[]> {
    return this.comments
      .filter((c) => c.fileId === fileId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
  }

  async deleteComment(id: string, userId: string): Promise<boolean> {
    const index = this.comments.findIndex((c) => c.id === id && c.userId === userId)
    if (index === -1) return false

    // Delete replies too
    const repliesToDelete = this.comments.filter((c) => c.parentId === id)
    repliesToDelete.forEach((reply) => {
      const replyIndex = this.comments.findIndex((c) => c.id === reply.id)
      if (replyIndex !== -1) this.comments.splice(replyIndex, 1)
    })

    this.comments.splice(index, 1)
    return true
  }

  async createBookmark(data: Omit<Bookmark, "id" | "createdAt">): Promise<Bookmark> {
    // Check if already bookmarked
    const existing = this.bookmarks.find((b) => b.userId === data.userId && b.fileId === data.fileId)
    if (existing) {
      throw new Error("الملف محفوظ بالفعل في المفضلة")
    }

    const bookmark: Bookmark = {
      id: generateSecureId(),
      ...data,
      createdAt: new Date(),
    }
    this.bookmarks.push(bookmark)
    return bookmark
  }

  async getBookmarks(userId: string, folderName?: string): Promise<Bookmark[]> {
    let result = this.bookmarks.filter((b) => b.userId === userId)
    if (folderName) {
      result = result.filter((b) => b.folderName === folderName)
    }
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async deleteBookmark(id: string, userId: string): Promise<boolean> {
    const index = this.bookmarks.findIndex((b) => b.id === id && b.userId === userId)
    if (index === -1) return false

    this.bookmarks.splice(index, 1)
    return true
  }

  async isBookmarked(userId: string, fileId: string): Promise<boolean> {
    return this.bookmarks.some((b) => b.userId === userId && b.fileId === fileId)
  }

  async getBookmarkFolders(userId: string): Promise<string[]> {
    const folders = new Set<string>()
    this.bookmarks.filter((b) => b.userId === userId && b.folderName).forEach((b) => folders.add(b.folderName!))
    return Array.from(folders).sort()
  }

  async getOrCreateUserPoints(userEmail: string, userName?: string): Promise<UserPoints> {
    let userPoints = this.userPoints.find((up) => up.userId === userEmail)

    if (!userPoints) {
      userPoints = {
        userId: userEmail,
        userEmail,
        userName,
        totalPoints: 0,
        achievementsCount: 0,
        uploadsCount: 0,
        helpfulVotes: 0,
        rank: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      this.userPoints.push(userPoints)
      this.updateRanks()
    }

    return userPoints
  }

  async addPoints(userEmail: string, points: number): Promise<void> {
    const userPoints = await this.getOrCreateUserPoints(userEmail)
    userPoints.totalPoints += points
    userPoints.updatedAt = new Date()
    this.updateRanks()
  }

  async awardAchievement(userEmail: string, achievementType: AchievementType): Promise<void> {
    // Check if already earned
    const existing = this.userAchievements.find(
      (ua) => ua.userId === userEmail && ua.achievementType === achievementType,
    )
    if (existing) return

    const achievement = this.achievements.find((a) => a.type === achievementType)
    if (!achievement) return

    // Award achievement
    this.userAchievements.push({
      id: generateSecureId(),
      userId: userEmail,
      achievementType,
      earnedAt: new Date(),
    })

    // Add points
    await this.addPoints(userEmail, achievement.points)

    // Update count
    const userPoints = await this.getOrCreateUserPoints(userEmail)
    userPoints.achievementsCount++

    await this.createNotification({
      userId: userEmail,
      type: "achievement_earned",
      title: "إنجاز جديد!",
      message: `لقد حصلت على إنجاز "${achievement.titleAr}" (+${achievement.points} نقطة)`,
      read: false,
    })
  }

  async getUserAchievements(userEmail: string): Promise<Achievement[]> {
    const userAchievements = this.userAchievements.filter((ua) => ua.userId === userEmail)
    return this.achievements.filter((a) => userAchievements.some((ua) => ua.achievementType === a.type))
  }

  async getLeaderboard(limit = 10): Promise<UserPoints[]> {
    return [...this.userPoints]
      .sort((a, b) => b.totalPoints - a.totalPoints)
      .slice(0, limit)
      .map((up, index) => ({ ...up, rank: index + 1 }))
  }

  private updateRanks(): void {
    const sorted = [...this.userPoints].sort((a, b) => b.totalPoints - a.totalPoints)
    sorted.forEach((up, index) => {
      const user = this.userPoints.find((u) => u.userId === up.userId)
      if (user) user.rank = index + 1
    })
  }

  async checkAndAwardAchievements(userEmail: string): Promise<void> {
    const userFiles = this.files.filter((f) => f.uploaderEmail === userEmail && f.status === "approved")
    const uploadsCount = userFiles.length

    // Check upload achievements
    if (uploadsCount === 1) {
      await this.awardAchievement(userEmail, "first_upload")
    } else if (uploadsCount === 10) {
      await this.awardAchievement(userEmail, "ten_uploads")
    } else if (uploadsCount === 50) {
      await this.awardAchievement(userEmail, "fifty_uploads")
    }

    // Check popular file
    const hasPopularFile = userFiles.some((f) => f.downloadsCount >= 100)
    if (hasPopularFile) {
      await this.awardAchievement(userEmail, "popular_file")
    }

    // Check total downloads
    const totalDownloads = userFiles.reduce((sum, f) => sum + f.downloadsCount, 0)
    if (totalDownloads >= 1000) {
      await this.awardAchievement(userEmail, "hundred_downloads")
    }

    // Check five star rating
    const hasFiveStarFile = userFiles.some((f) => f.ratingsAverage >= 4.8 && f.ratingsCount >= 5)
    if (hasFiveStarFile) {
      await this.awardAchievement(userEmail, "five_star_rating")
    }
  }

  async createStudyGroup(
    data: Omit<StudyGroup, "id" | "memberCount" | "createdAt" | "updatedAt">,
  ): Promise<StudyGroup> {
    const group: StudyGroup = {
      id: generateSecureId(),
      ...data,
      memberCount: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.studyGroups.push(group)

    // Add creator as admin member
    await this.addGroupMember({
      groupId: group.id,
      userId: data.creatorId,
      userEmail: data.creatorEmail,
      role: "admin",
    })

    return group
  }

  async getStudyGroups(subjectId?: string): Promise<StudyGroup[]> {
    let result = [...this.studyGroups].filter((g) => g.isPublic)
    if (subjectId) {
      result = result.filter((g) => g.subjectId === subjectId)
    }
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  async getStudyGroupById(id: string): Promise<StudyGroup | null> {
    return this.studyGroups.find((g) => g.id === id) || null
  }

  async addGroupMember(data: Omit<GroupMember, "id" | "joinedAt">): Promise<GroupMember> {
    // Check if already member
    const existing = this.groupMembers.find((gm) => gm.groupId === data.groupId && gm.userId === data.userId)
    if (existing) {
      throw new Error("أنت عضو بالفعل في هذه المجموعة")
    }

    const member: GroupMember = {
      id: generateSecureId(),
      ...data,
      joinedAt: new Date(),
    }
    this.groupMembers.push(member)

    // Update group member count
    const group = this.studyGroups.find((g) => g.id === data.groupId)
    if (group) {
      group.memberCount++
      group.updatedAt = new Date()
    }

    // Notify group admins
    const admins = this.groupMembers.filter((m) => m.groupId === data.groupId && m.role === "admin")
    for (const admin of admins) {
      if (admin.userId !== data.userId) {
        await this.createNotification({
          userId: admin.userId,
          type: "new_member",
          title: "عضو جديد",
          message: `انضم ${data.userName || data.userEmail} إلى مجموعتك الدراسية`,
          link: `/study-groups/${data.groupId}`,
          read: false,
        })
      }
    }

    return member
  }

  async getGroupMembers(groupId: string): Promise<GroupMember[]> {
    return this.groupMembers
      .filter((gm) => gm.groupId === groupId)
      .sort((a, b) => a.joinedAt.getTime() - b.joinedAt.getTime())
  }

  async isGroupMember(groupId: string, userId: string): Promise<boolean> {
    return this.groupMembers.some((gm) => gm.groupId === groupId && gm.userId === userId)
  }

  async createGroupMessage(data: Omit<GroupMessage, "id" | "createdAt">): Promise<GroupMessage> {
    const message: GroupMessage = {
      id: generateSecureId(),
      ...data,
      createdAt: new Date(),
    }
    this.groupMessages.push(message)
    return message
  }

  async getGroupMessages(groupId: string, limit = 50): Promise<GroupMessage[]> {
    return this.groupMessages
      .filter((gm) => gm.groupId === groupId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
      .slice(-limit)
  }

  async shareFileToGroup(groupId: string, fileId: string, sharedBy: string): Promise<GroupFile> {
    const groupFile: GroupFile = {
      id: generateSecureId(),
      groupId,
      fileId,
      sharedBy,
      sharedAt: new Date(),
    }
    this.groupFiles.push(groupFile)
    return groupFile
  }

  async getGroupFiles(groupId: string): Promise<GroupFile[]> {
    return this.groupFiles
      .filter((gf) => gf.groupId === groupId)
      .sort((a, b) => b.sharedAt.getTime() - a.sharedAt.getTime())
  }

  async getUserGroups(userId: string): Promise<StudyGroup[]> {
    const userGroupIds = this.groupMembers.filter((gm) => gm.userId === userId).map((gm) => gm.groupId)

    return this.studyGroups.filter((g) => userGroupIds.includes(g.id))
  }

  async updateStudyGroup(
    id: string,
    updates: { name?: string; description?: string; isPublic?: boolean },
  ): Promise<StudyGroup | null> {
    const group = this.studyGroups.find((g) => g.id === id)
    if (!group) return null

    if (updates.name !== undefined) group.name = updates.name
    if (updates.description !== undefined) group.description = updates.description
    if (updates.isPublic !== undefined) group.isPublic = updates.isPublic
    group.updatedAt = new Date()

    return group
  }

  async deleteStudyGroup(id: string): Promise<boolean> {
    const index = this.studyGroups.findIndex((g) => g.id === id)
    if (index === -1) return false

    // Remove all related data
    this.groupMembers = this.groupMembers.filter((gm) => gm.groupId !== id)
    this.groupMessages = this.groupMessages.filter((gm) => gm.groupId !== id)
    this.groupFiles = this.groupFiles.filter((gf) => gf.groupId !== id)
    this.studyGroups.splice(index, 1)

    return true
  }

  async createEmailVerification(email: string): Promise<EmailVerification> {
    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    // Delete old verifications for this email
    this.emailVerifications = this.emailVerifications.filter((ev) => ev.email !== email)

    const verification: EmailVerification = {
      id: generateSecureId(),
      email,
      code,
      verified: false,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
      createdAt: new Date(),
    }
    this.emailVerifications.push(verification)

    // In production, send email here
    console.log(`[v0] Verification code for ${email}: ${code}`)

    return verification
  }

  async verifyEmail(email: string, code: string): Promise<boolean> {
    const verification = this.emailVerifications.find((ev) => ev.email === email && ev.code === code && !ev.verified)

    if (!verification) return false
    if (verification.expiresAt < new Date()) return false

    verification.verified = true

    // Update or create user
    let user = this.users.find((u) => u.email === email)
    if (!user) {
      user = {
        id: email,
        email,
        verified: true,
        points: 0,
        rank: 0,
        createdAt: new Date(),
      }
      this.users.push(user)
    } else {
      user.verified = true
    }

    return true
  }

  async isEmailVerified(email: string): Promise<boolean> {
    const user = this.users.find((u) => u.email === email)
    return user?.verified || false
  }

  async getUser(email: string): Promise<User | null> {
    return this.users.find((u) => u.email === email) || null
  }

  private initializeAchievements() {
    this.achievements = [
      {
        id: generateSecureId(),
        type: "first_upload",
        title: "First Contribution",
        titleAr: "أول مساهمة",
        description: "Upload your first file",
        descriptionAr: "رفع أول ملف لك",
        icon: "🌟",
        points: 10,
      },
      {
        id: generateSecureId(),
        type: "ten_uploads",
        title: "Active Contributor",
        titleAr: "مساهم نشط",
        description: "Upload 10 files",
        descriptionAr: "رفع 10 ملفات",
        icon: "🔥",
        points: 50,
      },
      {
        id: generateSecureId(),
        type: "fifty_uploads",
        title: "Super Contributor",
        titleAr: "مساهم متميز",
        description: "Upload 50 files",
        descriptionAr: "رفع 50 ملف",
        icon: "💎",
        points: 200,
      },
      {
        id: generateSecureId(),
        type: "helpful_contributor",
        title: "Helpful Member",
        titleAr: "عضو مفيد",
        description: "Get 10 helpful votes",
        descriptionAr: "الحصول على 10 تقييمات إيجابية",
        icon: "❤️",
        points: 30,
      },
      {
        id: generateSecureId(),
        type: "popular_file",
        title: "Popular File",
        titleAr: "ملف شائع",
        description: "One of your files reaches 100 downloads",
        descriptionAr: "أحد ملفاتك وصل لـ 100 تحميل",
        icon: "📈",
        points: 40,
      },
      {
        id: generateSecureId(),
        type: "five_star_rating",
        title: "Five Star",
        titleAr: "خمس نجوم",
        description: "Get a 5-star rating on a file",
        descriptionAr: "الحصول على تقييم 5 نجوم",
        icon: "⭐",
        points: 25,
      },
      {
        id: generateSecureId(),
        type: "hundred_downloads",
        title: "Download Champion",
        titleAr: "بطل التحميل",
        description: "Your files total 1000 downloads",
        descriptionAr: "ملفاتك وصلت لـ 1000 تحميل",
        icon: "🏆",
        points: 100,
      },
    ]
  }
}

// Singleton instance
export const db = new Database()
export { STORAGE_CONFIG }
