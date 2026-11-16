import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { AdminSideLinks } from "../../Data/SideLinks";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(true);

  const isActive = (url: string) =>
    url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  return (
    <aside
      className={`group sticky top-[72px] z-10 hidden h-[calc(100vh-72px)] shrink-0 border-r border-[#e2e6d9] bg-white transition-all duration-300 lg:block ${
        open ? "w-[258px]" : "w-[82px]"
      }`}
    >
      <div className="flex h-full flex-col overflow-y-auto px-4 py-7">
        <div className={`mb-8 flex items-center ${open ? "gap-3 px-2" : "justify-center"}`}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#455230] text-lg font-bold text-white">
            E
          </div>
          {open && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-[0.16em] text-[#455230]">MARKETPLACE</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9BA685]">Admin workspace</p>
            </div>
          )}
        </div>

        {open && (
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BA685]">
            Workspace
          </p>
        )}

        <nav className="space-y-1.5">
          {AdminSideLinks.map((menu) => {
            const active = isActive(menu.url);
            const Icon = menu.icon;

            return (
              <button
                key={menu.url}
                type="button"
                aria-label={menu.name}
                onClick={() => navigate(menu.url)}
                className={`flex w-full items-center rounded-xl px-3 py-3 text-left text-sm transition ${
                  open ? "gap-3" : "justify-center"
                } ${
                  active
                    ? "bg-[#EBEBD8] font-semibold text-[#455230]"
                    : "text-[#76816b] hover:bg-[#f4f6ef] hover:text-[#455230]"
                }`}
              >
                <Icon size={21} />
                {open && <span>{menu.name}</span>}
                {open && active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#637545]" />}
              </button>
            );
          })}
        </nav>

        {open && (
          <div className="mt-auto rounded-2xl bg-[#455230] p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EBEBD8]">Store health</p>
            <p className="mt-2 text-sm leading-5 text-[#dfe5d0]">Your marketplace is ready for today.</p>
            <button
              type="button"
              onClick={() => navigate("/marketplace")}
              className="mt-4 text-xs font-semibold text-[#EBEBD8] underline underline-offset-4"
            >
              View marketplace
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        onClick={() => setOpen((value) => !value)}
        className="absolute -right-3 top-8 flex h-7 w-7 items-center justify-center rounded-full border border-[#e2e6d9] bg-white text-[#637545] shadow-sm transition hover:bg-[#EBEBD8]"
      >
        {open ? <ChevronLeft fontSize="small" /> : <ChevronRight fontSize="small" />}
      </button>
    </aside>
  );
};

export default Sidebar;
