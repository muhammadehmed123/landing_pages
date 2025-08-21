const features = [
  {
    icon: "/icon1.png",
    title: "Scrapes All Relevant Job Posts",
    desc: "Our engine continuously monitors job boards, company career pages, Upwork, AngelList, and LinkedIn Jobs in real-time."
  },
  {
    icon: "/icon2.png",
    title: "AI-Powered Quality Scoring",
    desc: "Each job post is scored using AI across company reputation, budget size, urgency, hiring behavior, and industry fit."
  },
  {
    icon: "/icon3.png",
    title: "Smart Categorization",
    desc: "Jobs are automatically labeled with tags like 'Highly Recommended,' 'Strategic Fit,' or 'Low Conversion Likelihood.'"
  },
  {
    icon: "/icon4.png",
    title: "Pain Point Extraction",
    desc: "Our system reads between the lines, spotting keywords and patterns to surface the real business needs behind each listing."
  },
  {
    icon: "/icon5.png",
    title: "Auto-Generated Proposals",
    desc: "Get tailored proposal intros, value-aligned pitches, suggested deliverables, and pricing structures instantly."
  },
  {
    icon: "/icon6.png",
    title: "Smart Insights",
    desc: "Get strategic recommendations per job with industry context and competitive intelligence to maximize your success rate."
  }
];

function Features() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "3rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto"
      }}
    >
      {features.map((feature, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left"
          }}
        >
          <img
            src={feature.icon}
            alt={feature.title}
            className="h-12 w-12"
          />
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "#1f2937",
              marginBottom: "12px",
              lineHeight: "1.2"
            }}
          >
            {feature.title}
          </h3>
          <p
            style={{
              color: "#4b5563",
              fontSize: "16px",
              lineHeight: "1.6"
            }}
          >
            {feature.desc}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Features;
