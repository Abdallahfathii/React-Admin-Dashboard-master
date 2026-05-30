import * as React from "react";
import {
  ThemeProvider,
  createTheme,
  styled,
} from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import TopBar from "./components/TopBar";
import SideBar from "./components/SideBar";
import { getDesignTokens } from "./theme";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

export default function MiniDrawer() {
  const { user, loading } = useAuth();
  const location = useLocation();

  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState(
    localStorage.getItem("currentMode") || "light"
  );
  const theme = React.useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        Loading...
      </Box>
    );
  }

  // ✅ الصفحات اللي مش محتاجة login
  const authRoutes = ["/login", "/register"];
  const isAuthPage = authRoutes.includes(location.pathname);

  // ✅ لو مش logged in وليس في صفحة auth → روح للـ login
  if (!user && !isAuthPage) {
    return <Navigate to="/login" replace />;
  }

  // ✅ لو logged in وفي صفحة auth → روح للـ dashboard
  if (user && isAuthPage) {
    return <Navigate to="/" replace />;
  }

  // ✅ لو في صفحة auth → اعرضها بدون Sidebar و TopBar
  if (isAuthPage) {
    return <Outlet />;
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <TopBar
          open={open}
          handleDrawerOpen={() => setOpen(true)}
          setMode={setMode}
          user={user}
        />
        <SideBar open={open} handleDrawerClose={() => setOpen(false)} />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}