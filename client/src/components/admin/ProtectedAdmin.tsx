import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "@/slice/config";

function ProtectedAdmin({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (!user.status || user.userData?.role !== "admin") {
      navigate("/admin/login");
    } else if (user.userData?.role === "customer") {
      navigate("/home");
    } else if (user.userData?.role === "provider") {
      navigate("/provider/dashboard");
    }
  }, [navigate, user]);

  return <>{children}</>;
}

export default ProtectedAdmin;
