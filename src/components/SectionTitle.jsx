function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
      <h2
        style={{
          fontSize: "48px",
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          color: "#1f2937",
          marginBottom: "24px"
        }}
      >
        🔍 {title}
      </h2>
      <p
        style={{
          color: "#4b5563",
          fontSize: "18px",
          maxWidth: "672px",
          margin: "0 auto",
          lineHeight: "1.6"
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}

export default SectionTitle;
