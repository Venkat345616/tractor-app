import Hero from "./components/Hero.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Footer from "./components/Footer.jsx";
import FarmerLogin from "./components/FarmerLogin.jsx";
import AdminLogin from "./components/AdminLogin.jsx";

export default function App() {
  if (window.location.pathname === "/farmer-login") {
    return <FarmerLogin />;
  }
  if (window.location.pathname === "/admin-login") {
    return <AdminLogin />;
  }

  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Footer />
    </>
  );
}
