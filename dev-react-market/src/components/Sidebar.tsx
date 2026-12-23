import SidenavBody from "./SidenavBody";
import { SidebarSection } from "../constants/constants";

interface SidebarProps {
  className?: string;
  activeSection: SidebarSection;
  onSelect: (section: SidebarSection) => void;
}

const Sidebar = ({ className, activeSection, onSelect }: SidebarProps) => {
  const handleCloseOffcanvas = (): void => {
    const offcanvasElement = document.getElementById(
      "offcanvasWithBothOptions",
    );

    if (!offcanvasElement) return;

    const bootstrapWindow = window as typeof window & {
      bootstrap?: {
        Offcanvas: {
          getOrCreateInstance: (element: Element) => { hide: () => void };
        };
      };
    };

    const offcanvasInstance =
      bootstrapWindow.bootstrap?.Offcanvas.getOrCreateInstance(
        offcanvasElement,
      );

    offcanvasInstance?.hide();
  };

  const handleSelect = (section: SidebarSection) => {
    onSelect(section);
    handleCloseOffcanvas();
  };

  return (
    <div className={className}>
      <button
        className="btn btn-dark"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasWithBothOptions"
        aria-controls="offcanvasWithBothOptions"
      >
        ☰ Menú
      </button>

      <div
        className="offcanvas offcanvas-start"
        data-bs-scroll="true"
        tabIndex={-1}
        id="offcanvasWithBothOptions"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold" id="sidebarMenuLabel">
            Mi Tienda
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Cerrar"
          />
        </div>
        <div className="offcanvas-body">
          <SidenavBody activeSection={activeSection} onSelect={handleSelect} />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
