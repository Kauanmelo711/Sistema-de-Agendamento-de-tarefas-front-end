import React from "react";
import KanbanBoard from "../../components/KanbanBoard";
import Sidebar from "../../components/SideBar";

const Home: React.FC = () => {
  return (
    <div className="flex h-screen"> 
      <Sidebar />
      <div className="flex flex-col flex-1 p-6 overflow-y-auto">
        <KanbanBoard />
      </div>
    </div>
  );
};

export default Home;
