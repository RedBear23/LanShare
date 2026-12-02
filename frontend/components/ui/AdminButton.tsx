"use client";

import { Settings } from "lucide-react";

export default function AdminButton() {
  const handleClick = () => {
    const adminUrl = `${window.location.protocol}//${window.location.hostname}:8000/admin/files/sharedfile/`;

    window.location.href = adminUrl;
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-xl border border-(--border-strong) bg-(--surface) px-4 py-2.5 text-sm font-semibold text-(--text-primary) transition-colors hover:bg-(--surface-hover)"
    >
      <Settings size={18} />
      <span>مدیریت فایل‌ها</span>
    </button>
  );
}
