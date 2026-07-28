"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useDashboardStore } from "@/lib/store"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { PageContent } from "@/components/dashboard/page-content"

export default function DashboardPage() {
  const router = useRouter()
  const { isAuthenticated } = useDashboardStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  // Don't render dashboard until auth check is complete
  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <DashboardHeader />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <PageContent />
        </main>
      </div>
    </div>
  )
}
