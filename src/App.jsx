import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { ProjectPage } from "./pages/ProjectsPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const projects = [
    {
      id: 1,
      name: "E-Commerce Website Redesign",
      client: "TechMart Ltd.",
      status: "Completed",
      deadline: "2025-07-30",
      earnings: 120,
    },
    {
      id: 2,
      name: "Mobile Banking App",
      client: "FinTrust Bank",
      status: "In Progress",
      deadline: "2025-09-10",
      earnings: 145,
    },
    {
      id: 3,
      name: "Restaurant Booking System",
      client: "DineEasy Co.",
      status: "Pending Review",
      deadline: "2025-09-25",
      earnings: 180,
    },
    {
      id: 4,
      name: "Portfolio Website",
      client: "Sarah Johnson (Freelancer)",
      status: "Completed",
      deadline: "2025-08-05",
      earnings: 50,
    },
    {
      id: 5,
      name: "Job Finder Platform",
      client: "CareerPath Inc.",
      status: "In Progress",
      deadline: "2025-10-01",
      earnings: 50,
    },
    {
      id: 6,
      name: "AI Chatbot Integration",
      client: "SmartSupport LLC",
      status: "On Hold",
      deadline: "2025-10-15",
      earnings: 200,
    },
  ];

  const stats = {
    totalProjects: projects.length,
    completed: projects.filter((p) => p.status === "Completed").length,
    inProgress: projects.filter((p) => p.status === "In Progress").length,
    pending: projects.filter(
      (p) => p.status === "Pending Review" || p.status === "On Hold"
    ).length,
    totalEarnings: projects.reduce((sum, p) => sum + p.earnings, 0),
  };

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={
            <Layout>
              <DashboardPage stats={stats} projects={projects} />
            </Layout>
          } exact/>
          <Route path="/projects" element={
            <Layout>
              <ProjectPage stats={stats} projects={projects} />
            </Layout>
          } exact/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
