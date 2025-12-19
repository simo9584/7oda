// Client-side Auth Service
// This is a simplified version that works with the API routes

export interface User {
  id: string
  email: string
  name: string
  role: "student" | "professor" | "admin" | "super_admin"
  avatar?: string
  verified: boolean
  points?: number
  rank?: number
  createdAt?: Date
  lastLogin?: Date
}

class AuthService {
  private currentUser: User | null = null

  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const result = await response.json()

      if (result.success) {
        this.currentUser = result.user
        if (typeof window !== "undefined") {
          localStorage.setItem("currentUser", JSON.stringify(result.user))
        }
      }

      return result
    } catch (error) {
      console.error("Login error:", error)
      return { success: false, error: "حدث خطأ في تسجيل الدخول" }
    }
  }

  async signup(
    email: string,
    password: string,
    name: string,
    role: "student" | "professor" = "student",
  ): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, role }),
      })

      const result = await response.json()

      if (result.success) {
        this.currentUser = result.user
        if (typeof window !== "undefined") {
          localStorage.setItem("currentUser", JSON.stringify(result.user))
        }
      }

      return result
    } catch (error) {
      console.error("Signup error:", error)
      return { success: false, error: "حدث خطأ في إنشاء الحساب" }
    }
  }

  async logout(): Promise<void> {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
    } catch (error) {
      console.error("Logout error:", error)
    }

    this.currentUser = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser")
    }
  }

  getCurrentUser(): User | null {
    if (this.currentUser) {
      return this.currentUser
    }

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("currentUser")
      if (stored) {
        try {
          this.currentUser = JSON.parse(stored)
          return this.currentUser
        } catch {
          return null
        }
      }
    }

    return null
  }

  async fetchCurrentUser(): Promise<User | null> {
    try {
      const response = await fetch("/api/auth/user")
      const result = await response.json()

      if (result.user) {
        this.currentUser = result.user
        if (typeof window !== "undefined") {
          localStorage.setItem("currentUser", JSON.stringify(result.user))
        }
        return result.user
      }

      // Clear stored user if session is invalid
      this.currentUser = null
      if (typeof window !== "undefined") {
        localStorage.removeItem("currentUser")
      }
      return null
    } catch (error) {
      console.error("Fetch user error:", error)
      return null
    }
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser()
    return user?.role === "admin" || user?.role === "super_admin"
  }

  isSuperAdmin(): boolean {
    const user = this.getCurrentUser()
    return user?.role === "super_admin"
  }

  isProfessor(): boolean {
    const user = this.getCurrentUser()
    return user?.role === "professor"
  }
}

export const authService = new AuthService()
