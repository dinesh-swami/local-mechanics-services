import { useState } from "react";
import { LogOut, Menu, ShieldCheck, Sparkles, UserCircle2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDispatch, useSelector } from "react-redux";
import apiClient from "@/utilis/apiClient";
import { logout } from "@/slice/authSlice";
import type { RootState } from "@/slice/config";

function Header() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const headerLinks = [
    { label: "Home", path: user?.status ? "/home" : "/" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const handleLogout = async () => {
    try {
      const response = await apiClient.logoutCustomer();

      if (response) {
        dispatch(logout());
        setMobileOpen(false);
        navigate("/login");
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const handleProviderLogout = async () => {
    try {
      const response = await apiClient.logoutProvider();

      if (response) {
        dispatch(logout());
        setMobileOpen(false);
        navigate("/provider/login");
      }
    } catch (error) {
      console.error("Error during provider logout:", error);
    }
  };

  const handleAdminLogout = async () => {
    try {
      const response = await apiClient.adminLogout();

      if (response) {
        dispatch(logout());
        setMobileOpen(false);
        navigate("/admin/login");
      }
    } catch (error) {
      console.error("Error during admin logout:", error);
    }
  };

  const handleMobileAction = () => {
    if (!user?.status) {
      navigate("/login");
      setMobileOpen(false);
      return;
    }

    if (user?.userData?.role === "customer") {
      void handleLogout();
      return;
    }

    if (user?.userData?.role === "provider") {
      void handleProviderLogout();
      return;
    }

    void handleAdminLogout();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/60 bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div
            className="flex cursor-pointer items-center gap-3"
            onClick={() => navigate(user?.status ? "/home" : "/")}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-400 text-white shadow-lg shadow-cyan-500/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold tracking-tight text-slate-900">Booklio</p>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
                Service Booking
              </p>
            </div>
          </div>

          <ul className="hidden items-center gap-2 md:flex">
            {headerLinks.map(({ label, path }) => (
              <li
                onClick={() => navigate(path)}
                key={label}
                className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {label}
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            {user.status ? (
              <Popover>
                <PopoverTrigger>
                  <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-2 shadow-sm transition hover:shadow-md">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-400 text-white">
                      <UserCircle2 className="h-5 w-5" />
                    </div>
                    <div className="pr-3 text-left">
                      <p className="max-w-36 truncate text-sm font-semibold text-slate-900">
                        {user?.userData?.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        {user?.userData?.role}
                      </p>
                    </div>
                  </div>
                </PopoverTrigger>

                <PopoverContent align="end" className="w-80">
                  <PopoverHeader>
                    <div className="relative flex gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white shadow-sm">
                        <UserCircle2 className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <h5 className="truncate text-lg font-semibold text-slate-950">
                          {user?.userData?.name}
                        </h5>
                        <h6 className="truncate text-sm text-slate-500">{user?.userData?.email}</h6>

                        {user?.userData?.role === "customer" && (
                          <button
                            onClick={() => navigate("/profile")}
                            className="mt-3 text-sm font-semibold text-sky-600 transition hover:text-sky-700"
                          >
                            View profile
                          </button>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          if (user?.userData?.role === "customer") {
                            void handleLogout();
                          } else if (user?.userData?.role === "provider") {
                            void handleProviderLogout();
                          } else if (user?.userData?.role === "admin") {
                            void handleAdminLogout();
                          }
                        }}
                        className="absolute right-0 top-0 rounded-full p-2 text-rose-500 transition hover:bg-rose-50"
                        aria-label="Log out"
                      >
                        <LogOut className="w-4" />
                      </button>
                    </div>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Login
              </button>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-full border border-slate-200 p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="space-y-4 border-t border-slate-200 pb-5 pt-4 md:hidden">
            <ul className="flex flex-col gap-2">
              {headerLinks.map(({ label, path }) => (
                <li
                  key={label}
                  onClick={() => {
                    navigate(path);
                    setMobileOpen(false);
                  }}
                  className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  {label}
                </li>
              ))}
            </ul>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm">
                  {user.status ? <UserCircle2 className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {user?.status ? user?.userData?.name : "Guest access"}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {user?.status ? user?.userData?.email : "Login to manage bookings"}
                  </p>
                </div>
              </div>
              {user?.status && user?.userData?.role === "customer" && (
                <button
                  onClick={() => {
                    navigate("/profile");
                    setMobileOpen(false);
                  }}
                  className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  View profile
                </button>
              )}
              <button
                onClick={handleMobileAction}
                className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {user.status ? "Logout" : "Login"}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
