import { Outlet, useLocation } from "react-router";
import MainNav from "../components/MainNav";
import Footer from "../components/Footer";

function Layout() {

    const location = useLocation();
    const noFooterPaths = ["/petinfo"];
    const shouldShowFooter = !noFooterPaths.includes(location.pathname);


  return (
    <div>
      <MainNav />
      <Outlet />
      {shouldShowFooter && <Footer />}
    </div>
  );
}

export default Layout;
