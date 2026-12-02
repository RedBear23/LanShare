
export default function Loading() {
  return (
    <div className="surface py-12 flex flex-col items-center justify-center gap-3">
      <div className="w-7 h-7 border-[3px] border-[#dce8f5] border-t-[#568fcf] rounded-full animate-spin" />

      <p className="text-sm text-[#777e87]">
        در حال دریافت فایل‌ها...
      </p>
    </div>
  );
}
