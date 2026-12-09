export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Arijit Baksi",
    jobTitle: "Software Developer",
    url: "https://portfilo-three-sigma.vercel.app/",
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
    sameAs: ["https://github.com/ZERO533", "https://leetcode.com/u/ari533/"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
