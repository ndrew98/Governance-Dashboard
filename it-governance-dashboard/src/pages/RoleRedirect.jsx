import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RoleRedirect() {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role === "Admin") navigate("/dashboard/admin");
    else if (user.role === "Manager") navigate("/dashboard/policies");
    else if (user.role === "User" || user.role === "Viewer")
      navigate("/dashboard/user");
    else navigate("/unauthorized");
  }, [user, navigate]); // ✅ Add dependencies!

  return null; // ✅ Don't render anything during redirect
}
