// Database Types - Strong typing for all entities

export type FileType = "exam" | "summary" | "course"
export type FileStatus = "pending" | "approved" | "rejected"
export type AdminRole = "admin" | "super_admin"
export type TicketStatus = "open" | "in-progress" | "resolved" | "closed"
export type TicketPriority = "low" | "medium" | "high"
export type NotificationType =
  | "file_approved"
  | "file_rejected"
  | "new_comment"
  | "comment_reply"
  | "achievement_earned"
  | "study_group_invite"
  | "new_member"
export type AchievementType =
  | "first_upload"
  | "helpful_contributor"
  | "popular_file"
  | "five_star_rating"
  | "ten_uploads"
  | "fifty_uploads"
  | "hundred_downloads"

export interface Subject {
  id: string
  name: string
  nameAr: string
  code: string
  description?: string
  icon: string
  filesCount: number
  createdAt: Date
}

export interface File {
  id: string
  subjectId: string
  title: string
  description?: string
  fileUrl: string
  fileSize: number // in bytes
  fileType: FileType
  uploaderEmail: string
  status: FileStatus
  adminNote?: string
  reviewedBy?: string
  reviewedAt?: Date
  downloadsCount: number
  ratingsAverage: number
  ratingsCount: number
  createdAt: Date
  updatedAt: Date
}

export interface Rating {
  id: string
  fileId: string
  rating: number // 1-5
  ipAddress: string
  createdAt: Date
}

export interface Admin {
  id: string
  email: string
  name: string
  role: AdminRole
  createdAt: Date
  lastLogin?: Date
}

export interface Stats {
  totalFiles: number
  totalDownloads: number
  totalContributors: number
  pendingFiles: number
  filesThisWeek: number
}

export interface UploadFileData {
  subjectId: string
  title: string
  description?: string
  fileType: FileType
  uploaderEmail: string
  file: File
}

export interface SupportTicket {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: TicketStatus
  priority: TicketPriority
  assignedTo?: string
  response?: string
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  link?: string
  read: boolean
  createdAt: Date
}

export interface Comment {
  id: string
  fileId: string
  userId: string
  userEmail: string
  userName?: string
  content: string
  parentId?: string // For replies
  createdAt: Date
  updatedAt: Date
}

export interface Bookmark {
  id: string
  userId: string
  userEmail: string
  fileId: string
  folderName?: string
  createdAt: Date
}

export interface Achievement {
  id: string
  type: AchievementType
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  icon: string
  points: number
}

export interface UserPoints {
  userId: string
  userEmail: string
  userName?: string
  totalPoints: number
  achievementsCount: number
  uploadsCount: number
  helpfulVotes: number
  rank: number
  createdAt: Date
  updatedAt: Date
}

export interface UserAchievement {
  id: string
  userId: string
  achievementType: AchievementType
  earnedAt: Date
}

export interface StudyGroup {
  id: string
  name: string
  description?: string
  subjectId: string
  creatorId: string
  creatorEmail: string
  memberCount: number
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

export interface GroupMember {
  id: string
  groupId: string
  userId: string
  userEmail: string
  userName?: string
  role: "admin" | "member"
  joinedAt: Date
}

export interface GroupMessage {
  id: string
  groupId: string
  userId: string
  userEmail: string
  userName?: string
  content: string
  createdAt: Date
}

export interface GroupFile {
  id: string
  groupId: string
  fileId: string
  sharedBy: string
  sharedAt: Date
}

export interface EmailVerification {
  id: string
  email: string
  code: string
  verified: boolean
  expiresAt: Date
  createdAt: Date
}

export interface User {
  id: string
  email: string
  name?: string
  verified: boolean
  points: number
  rank: number
  createdAt: Date
}
