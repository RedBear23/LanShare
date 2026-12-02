import AdminButton from "../ui/AdminButton"

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[#34383e] flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.8"
            className="w-6 h-6"
          >
            <path d="M3 8.5 12 3l9 5.5v10L12 21l-9-2.5v-10Z" />
            <path d="m3.5 8.5 8.5 5 8.5-5M12 13.5V21" />
          </svg>
        </div>


        <div>
          <h1 className="text-xl font-bold tracking-tight">
            LanShare
          </h1>
          <p className="text-xs text-[#777e87]">
            فضای شخصی انتقال فایل
          </p>
        </div>
      </div>

            <AdminButton />


      <div className="flex items-center gap-2 bg-white border border-[#e7e9ec] rounded-full px-3 py-2">
        <span className="w-2 h-2 rounded-full bg-green-500" />
        <span className="text-xs font-medium text-[#555b63]">
          شبکه محلی
        </span>
      </div>
    </header>
  );
}
