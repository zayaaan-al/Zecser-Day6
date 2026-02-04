export default function JobCard({ job }) {
  return (
    <div style={styles.card}>
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Experience:</strong> {job.experience}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      <button style={styles.btn} onClick={() => alert(`Applied to ${job.title}`)}>
        Apply
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  btn: {
    marginTop: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
  },
};
