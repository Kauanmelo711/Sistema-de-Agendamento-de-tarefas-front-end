import React, { useEffect, useState } from "react";
import {
  FaHome,
  FaTasks,
  FaUserCircle,
  FaBars,
  FaPlusCircle,
  FaSignOutAlt
} from "react-icons/fa";
import { decodeToken } from "../../utils/decodeToken/decodeToken";
import { NavLink } from "react-router-dom";
import { SidebarWrapper, HamburgerButton } from "./style";
import { useAuth } from "../../context/AuthContext/AuthContext";
import CreateTaskModal from "../ModalCreateTask";

const Sidebar: React.FC = () => {
  const [userName, setUserName] = useState("User 01");
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = decodeToken(token);
      if (decoded) {
        setUserName(decoded.fullName || decoded.FullName || decoded.name || "");
      }
    }
  }, []);

  const handleCreateTaskClick = (e: React.MouseEvent) => {
    e.preventDefault(); 
    setShowModal(true);
  };

  const navItems = [
    { to: "/", label: "Home", icon: <FaHome /> },
    { to: "#", label: "Criar nova tarefa", icon: <FaPlusCircle />, onClick: handleCreateTaskClick },
  ];

  return (
    <>
      <HamburgerButton onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </HamburgerButton>

      <SidebarWrapper className={isOpen ? "open" : ""}>
        <div className="sidebar__top">
          <div className="font-bold text-lg items-center flex flex-row gap-4 mb-4">
            <FaTasks size={"32px"} />
            <span>Sistema de Tarefas</span>
          </div>

          <nav className="sidebar__nav">
            {navItems.map(({ to, label, icon, onClick }) => (
              <NavLink
                key={to + label}
                to={to}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
                }
                onClick={(e) => {
                  if (onClick) {
                    onClick(e);
                  } else {
                    setIsOpen(false);
                  }
                }}
              >
                {icon}
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 align-start justify-start">
          <div className="flex flex-row gap-2 items-center justify-start">
            <FaUserCircle size={"24px"} />
            <span>{userName}</span>
          </div>
          <button
            className="flex flex-row gap-2 items-center justify-start"
            onClick={logout}
          >
            <FaSignOutAlt size={"24px"} />
            <span>Sair</span>
          </button >
        </div>
      </SidebarWrapper>

      
      <CreateTaskModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export default Sidebar;
