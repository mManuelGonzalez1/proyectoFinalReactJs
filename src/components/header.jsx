//Components
import { NavBar } from "./NavBar.jsx";
import { IconsContainer } from "./IconsContainer.jsx";

function Header() {
  return (
    <header className="header">
      <img src="logo.png" alt="Logo" />
      <NavBar />
      <IconsContainer />
    </header>
  );
}
export default Header;
