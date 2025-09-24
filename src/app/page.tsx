export default function HomePage() {
  return (
    <section style={{ textAlign: "center", padding: "50px 20px" }}>
      <img
        src="/khurram.jpg"
        alt="Fitness Banner"
        style={{
          width: "15%",
          maxHeight: "450px",
          objectFit: "cover",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
        }}
      />
      <h1 style={{ fontSize: "44px", margin: "30px 0 15px", color: "#ff6b6b" }}>
        🏋️ Welcome to Health & Fitness Hub
      </h1>
      <p style={{ fontSize: "20px", maxWidth: "800px", margin: "0 auto", color: "#636e72" }}>
        Your one-stop platform for workouts, diet plans, fitness blogs, and expert tips to live a healthy and energetic lifestyle.
      </p>
    </section>
  );
}
