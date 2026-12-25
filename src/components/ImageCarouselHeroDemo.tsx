import { ImageCarouselHero } from "./ui/ai-image-generator-hero"

export function ImageCarouselHeroDemo() {
  const demoImages = [
    {
      id: "1",
      src: "/images/earthai-cover.svg",
      alt: "EarthAI — CO₂ & NO₂ Forecasting",
      tag: "ML + React",
      rotation: 0,
    },
    {
      id: "2",
      src: "/images/handsign-cover.svg",
      alt: "Hand Sign Recognition",
      tag: "OpenCV",
      rotation: 0,
    },
    {
      id: "3",
      src: "/images/naturekart-cover.svg",
      alt: "NatureKart Marketplace",
      tag: "MERN + AI",
      rotation: 0,
    },
    {
      id: "4",
      src: "/images/ai-stack-cover.svg",
      alt: "Core Engineering Stack",
      tag: "Overview",
      rotation: 0,
    },
  ]

  const demoFeatures = [
    {
      index: "01",
      title: "AI & Machine Learning",
      description: "Hands-on experience with TensorFlow, PyTorch, OpenCV, Prompt Engineering, and Generative AI.",
    },
    {
      index: "02",
      title: "Full-Stack Engineering",
      description: "End-to-end applications built with React.js, Node.js, Express.js, REST APIs, MongoDB, and MySQL.",
    },
    {
      index: "03",
      title: "Data & Analytics",
      description: "EDA, feature engineering, BI dashboards, and stakeholder reporting using Python and MySQL.",
    },
  ]

  return (
    <section className="relative z-20">
      <ImageCarouselHero
        title="Built for Intelligence & Clarity"
        description="Combining machine learning, computer vision, and Generative AI with scalable React, Node.js, and MongoDB applications."
        ctaText="Explore Projects"
        onCtaClick={() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        }}
        images={demoImages}
        features={demoFeatures}
      />
    </section>
  )
}
