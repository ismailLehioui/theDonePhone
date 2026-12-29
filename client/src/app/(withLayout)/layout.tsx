'use client';

import Contents from "@/components/UI/Content";
import SideBar from "@/components/UI/Sidebar";
import { isLoggedIn } from "@/service/auth.service";
import { isAppHydrated } from "@/lib/hydration";
import { Layout } from "antd";
import DashboardSkeleton from "@/components/UI/DashboardSkeleton";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const isUserLoggedIn = isLoggedIn();
  const router = useRouter();
  // Ready at once on client-side navigation; on a full page load, wait for the effect below.
  const [isLoading, setIsLoading] = useState<boolean>(() => isAppHydrated() && isUserLoggedIn);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isUserLoggedIn) {
      router.replace('/login');
      return;
    }
    setIsLoading(true)
  }, [router, isUserLoggedIn]);

  if (!isLoading) {
    return <DashboardSkeleton />
  }

  return (
    <Layout hasSider style={{ minHeight: '100vh' }}>
      <SideBar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />
      <Contents onOpenSidebar={() => setMobileSidebarOpen(true)}>
        {children}
      </Contents>
    </Layout>
  )
}

export default DashboardLayout;