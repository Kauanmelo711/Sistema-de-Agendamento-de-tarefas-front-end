import styled from "styled-components";

export const SidebarWrapper = styled.aside`
  background-color: #111827;
  color: white;
  height: 100vh;
  width: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;

  transition: transform 0.3s ease-in-out;

  /* MOBILE */
  @media (max-width: 768px) {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 1000;
    transform: translateX(-100%);
    box-shadow: 2px 0 5px rgba(0, 0, 0, 0.5);

    &.open {
      transform: translateX(0);
    }
  }

  .sidebar__top {
    display: flex;
    flex-direction: column;
  }

  .sidebar__logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.25rem;
    font-weight: bold;
    margin-bottom: 2rem;
  }

  .sidebar__nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .sidebar__link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    border-radius: 0.375rem;
    color: #cbd5e1;
    font-size: 0.95rem;
    font-weight: 500;
    transition: background-color 0.2s ease;
    text-decoration: none;
  }

  .sidebar__link:hover {
    background-color: #1f2937;
    color: white;
  }

  .sidebar__link--active {
    background-color: #374151;
    color: white;
  }

  .sidebar__user {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: white;
    padding-top: 1rem;
  }
`;


export const HamburgerButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    background: none;
    border: none;
    color: white;
    padding: 1rem;
    font-size: 1.5rem;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1100;
    background-color: #111827;
  }
`;
