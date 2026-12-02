
export default function EmptyState() {
  return (
    <div className="surface py-16 px-6 text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#f5f6f7] flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#a0a5ac"
          strokeWidth="1.7"
          className="w-7 h-7"
        >
          <path d="M4 5h16v14H4z" />
          <path d="M8 9h8M8 13h5" />
        </svg>
      </div>

      <h3 className="font-semibold text-[#34383e] mb-2">
        هنوز فایلی وجود ندارد
      </h3>

      <p className="text-sm text-[#777e87]">
        برای شروع، اولین فایل خود را آپلود کنید.
      </p>
    </div>
  );
}
