"use client";

import ProtectedRoute from "@/components/protectedRoute";
import DashboardContent from "./DashboardContent";

export default function Page() {
  return (
    <ProtectedRoute requireAdmin>
      <DashboardContent />
    </ProtectedRoute>
  );
}
