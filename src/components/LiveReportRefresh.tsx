"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function LiveReportRefresh() {
  const router = useRouter();
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      router.refresh();
      setUpdatedAt(new Date());
    }, 15000);
    return () => window.clearInterval(timer);
  }, [router]);

  return <div className="live-report-refresh" role="status">
    <span>● Kết quả trực tiếp · tự cập nhật mỗi 15 giây{updatedAt ? ` · kiểm tra lúc ${updatedAt.toLocaleTimeString("vi-VN")}` : ""}</span>
    <button type="button" className="text-button" onClick={() => { router.refresh(); setUpdatedAt(new Date()); }}>Cập nhật ngay</button>
  </div>;
}
