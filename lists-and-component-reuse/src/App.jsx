import JobList from "./components/JobList";


const jobs = [
  { id: 1, title: "Frontend Developer", company: "TechNova", experience: "1-3 Years", salary: "₹4–6 LPA" },
  { id: 2, title: "MERN Stack Developer", company: "CodeVerse", experience: "0-2 Years", salary: "₹3–5 LPA" },
  { id: 3, title: "React Native Developer", company: "AppSprint", experience: "2-4 Years", salary: "₹6–9 LPA" },
];

export default function App() {
  return (
    <div style={{ padding: "30px", background: "#f1f5f9", minHeight: "100vh" }}>
      <h2>Job Openings</h2>
      <JobList jobs={jobs} />
    </div>
  );
}
