export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Arijit Baksi",
    jobTitle: "Software Developer",
    url: "https://arijit-baksi.vercel.app",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Kalyani Government Engineering College"
    },
    knowsAbout: [
      "Software Development",
      "Artificial Intelligence",
      "Web Development",
      "Algorithms",
      "Problem Solving"
    ],
    sameAs: ["https://github.com/", "https://www.linkedin.com/"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
