import { SidebarSection } from "../constants/constants";

interface SidenavBodyProps {
  activeSection: SidebarSection;
  onSelect: (section: SidebarSection) => void;
}

function SidenavBody({ activeSection, onSelect }: SidenavBodyProps) {
  const baseClassName =
    "btn text-start d-flex align-items-center gap-2 rounded px-3 py-2 w-100 border-0";
  const menuItems: {
    id: number;
    icono: string;
    texto: string;
    section: SidebarSection;
  }[] = [
    {
      id: 0,
      icono: "🏠",
      texto: "Dashboard",
      section: "dashboard",
    },
    {
      id: 1,
      icono: "📂",
      texto: "Categorías",
      section: "categorias",
    },
    {
      id: 2,
      icono: "📦",
      texto: "Productos",
      section: "productos",
    },
    {
      id: 3,
      icono: "👥",
      texto: "Clientes",
      section: "clientes",
    },
    {
      id: 4,
      icono: "🛒",
      texto: "Compras",
      section: "compras",
    },
    {
      id: 5,
      icono: "💰",
      texto: "Ventas",
      section: "ventas",
    },
  ];

  return (
    <nav className="nav flex-column gap-2">
      {menuItems.map((item) => {
        const isActive = activeSection === item.section;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.section)}
            className={`${baseClassName} ${
              isActive ? "bg-dark text-white" : "bg-light text-dark"
            }`}
          >
            <span>{item.icono}</span>
            <span>{item.texto}</span>
          </button>
        );
      })}
    </nav>
  );
}
export default SidenavBody;
