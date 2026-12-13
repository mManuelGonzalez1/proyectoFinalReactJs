//Components
import { Navbar } from "./NavBar.jsx";
import { IconsContainer } from "./IconsContainer.jsx";

export function Header() {
  return (
    <header className="header">
      <img src="logo.png" alt="Logo" />
      <Navbar />
      <IconsContainer />
    </header>
  );
}
