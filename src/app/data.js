import s1 from "/service-1.jpg";
import s2 from "/service-2.jpg";
import s3 from "/service-3.jpg";
import s4 from "/service-4.jpg";
import s5 from "/service-5.jpg";
import s6 from "/service-6.jpg";
import benefit1 from "/benefit-1.png";
import benefit2 from "/benefit-2.png";
import benefit3 from "/benefit-3.png";
import benefit4 from "/benefit-4.png";
import { FaCar } from "react-icons/fa";
import { FaScrewdriverWrench } from "react-icons/fa6";

export const services = [
  {
    id: "scratch-dent-repair",
    title: "Scratch & Dent Repair",
    icon: FaScrewdriverWrench,
    img: s1,
    description:
      "We repair minor scratches and dents to restore your car’s original look. Precision tools and expert finishing ensure smooth, flawless results.",
    overview:
      "At Alliance Bodyshop, our Scratch & Dent Repair service focuses on restoring your vehicle’s exterior without compromising its original paint and structure. We repair minor dents, scratches, and surface imperfections caused by daily wear or minor impacts. Using advanced tools and precision techniques, our technicians ensure smooth finishing and accurate paint matching. The result is a flawless appearance that enhances both the look and value of your vehicle.",

    commonIssuesText:
      "Scratches and dents can occur from parking mishaps, road debris, or minor collisions. If left untreated, they can affect your car’s appearance and may lead to paint damage or rust over time. Our inspection process helps identify both visible and hidden surface issues.",

    commonIssues: [
      "Surface scratches and paint scuffs caused by daily driving",
      "Minor dents from parking impacts or door collisions",
      "Clear coat damage due to friction or debris",
      "Small body panel deformations affecting appearance",
      "Paint fading and discoloration around damaged areas",
    ],

    faqs: [
      {
        question: "Can my car be restored after a major accident?",
        answer:
          "Yes, most vehicles can be fully restored with professional inspection and expert repairs that focus on safety, structure, and appearance.",
      },
      {
        question: "How long does accident repair usually take?",
        answer:
          "Repair time depends on the severity of the damage. Minor accidents may take a few days, while major repairs can take longer.",
      },
      {
        question: "Do you work with insurance companies?",
        answer:
          "Yes, we assist with insurance claims and work closely with insurers to ensure a smooth repair process.",
      },
    ],

    benefitsIntro:
      "Our Scratch & Dent Repair service is designed to improve both appearance and protection. We focus on high-quality repairs that preserve your car’s original finish while ensuring long-term durability.",

    benefits: [
      {
        img: benefit1,
        title: "Flawless Finish",
        desc: "Advanced repair techniques ensure smooth surfaces and accurate paint matching for a factory-like appearance.",
      },
      {
        img: benefit1,
        title: "Paint Protection",
        desc: "We protect your vehicle’s original paint to prevent peeling, fading, or further surface damage.",
      },
      {
        img: benefit1,
        title: "Cost-Effective Repair",
        desc: "Minor repairs help avoid expensive panel replacements and maintain your car’s value.",
      },
      {
        img: benefit1,
        title: "Quick Turnaround",
        desc: "Efficient repair processes allow us to restore your car in minimal time without compromising quality.",
      },
    ],

    faqs: [
      {
        question: "Can scratches and dents be repaired without repainting?",
        answer:
          "Yes, many minor scratches and dents can be repaired using specialized techniques that preserve the original paint, depending on the depth and location of the damage.",
      },
      {
        question: "How long does scratch and dent repair take?",
        answer:
          "Most minor repairs can be completed within a few hours. More complex damage may require additional time after inspection.",
      },
      {
        question: "Will the repaired area match the rest of my car?",
        answer:
          "Absolutely. Our technicians use precise color matching and finishing methods to ensure seamless blending with the surrounding paint.",
      },
      {
        question: "Is it necessary to fix small dents immediately?",
        answer:
          "Yes, addressing small dents early helps prevent paint damage, rust formation, and more costly repairs in the future.",
      },
    ],
  },
  {
    id: "accident-repair",
    title: "Accident Repair",
    icon: FaCar,
    img: s2,
    description:
      "Complete accident repair services to bring your vehicle back to safe condition. From bodywork to paint matching, we restore strength and appearance.",
    overview:
      "Our Accident Repair service at Alliance Bodyshop is designed to restore your vehicle after minor or major collisions. We focus on structural integrity, safety, and appearance to bring your car back to pre-accident condition. Using modern equipment and precise repair techniques, our experts ensure correct alignment, strength, and flawless finishing.",

    commonIssuesText:
      "Accidents often cause visible and hidden damage that can affect safety and performance if not properly repaired.",

    commonIssues: [
      "Structural body and frame damage after collisions",
      "Misaligned doors, panels, or bumpers",
      "Cracked paint and surface deformation",
      "Suspension and steering alignment issues",
      "Damaged lights, mirrors, or exterior components",
    ],

    benefitsIntro:
      "Our accident repair solutions prioritize safety, durability, and quality restoration.",

    benefits: [
      {
        img: benefit1,
        title: "Structural Safety",
        desc: "We restore your vehicle’s strength and alignment to ensure safe driving conditions.",
      },
      {
        img: benefit2,
        title: "Accurate Paint Matching",
        desc: "Advanced paint matching delivers a seamless and uniform finish.",
      },
      {
        img: benefit3,
        title: "Certified Technicians",
        desc: "Repairs are performed by skilled professionals using industry-approved methods.",
      },
      {
        img: benefit4,
        title: "Complete Restoration",
        desc: "From bodywork to finishing, we handle the entire repair process.",
      },
    ],

    faqs: [
      {
        question: "Can my car be restored after a major accident?",
        answer:
          "Yes, most vehicles can be fully restored with professional inspection and expert repairs that focus on safety, structure, and appearance.",
      },
      {
        question: "How long does accident repair usually take?",
        answer:
          "Repair time depends on the severity of the damage. Minor accidents may take a few days, while major repairs can take longer.",
      },
      {
        question: "Do you work with insurance companies?",
        answer:
          "Yes, we assist with insurance claims and work closely with insurers to ensure a smooth repair process.",
      },
    ],
  },
  {
    id: "car-body-repairs",
    title: "Car Body Repairs",
    icon: FaScrewdriverWrench,
    img: s3,
    description:
      "Professional repair solutions for damaged panels, bumpers, and body parts. Built for durability with high-quality materials and skilled workmanship.",
    overview:
      "Alliance Bodyshop offers professional car body repair services to fix damaged panels, bumpers, and exterior parts. Our focus is on restoring shape, strength, and appearance using durable materials and precise craftsmanship. Every repair is completed with attention to detail for long-lasting results.",

    commonIssuesText:
      "Body damage can occur due to minor impacts, wear and tear, or environmental factors.",

    commonIssues: [
      "Dented or damaged body panels from minor impacts",
      "Cracked or broken bumpers",
      "Rust formation due to paint damage",
      "Loose or misaligned exterior parts",
      "Surface corrosion caused by weather exposure",
    ],

    benefitsIntro:
      "Our body repair services improve both aesthetics and vehicle protection.",

    benefits: [
      {
        img: benefit1,
        title: "Durable Repairs",
        desc: "Strong materials ensure long-term reliability and resistance.",
      },
      {
        img: benefit2,
        title: "Enhanced Appearance",
        desc: "Restores your vehicle’s original look and finish.",
      },
      {
        img: benefit3,
        title: "Precision Workmanship",
        desc: "Careful shaping and alignment for factory-level results.",
      },
      {
        img: benefit4,
        title: "Rust Prevention",
        desc: "Early repairs help prevent corrosion and further damage.",
      },
    ],

    faqs: [
      {
        question: "Do car body repairs require repainting?",
        answer:
          "Some repairs require repainting, while others can be completed with minimal paint work depending on the damage level.",
      },
      {
        question: "Can rust be fully removed from body panels?",
        answer:
          "Yes, early-stage rust can be treated and repaired to prevent further corrosion and restore the panel’s strength.",
      },
      {
        question: "How long do body repairs last?",
        answer:
          "With proper materials and expert workmanship, body repairs are durable and designed to last for years.",
      },
    ],
  },
  {
    id: "mechanical-repairs",
    title: "Mechanical Repairs",
    icon: FaCar,
    img: s4,
    description:
      "Expert diagnostics and mechanical repairs for reliable performance. We fix issues accurately to keep your car safe and road-ready.",
    overview:
      "Our Mechanical Repair services focus on diagnosing and fixing issues that affect your vehicle’s performance and safety. From engine concerns to suspension problems, our technicians use advanced diagnostics to deliver accurate and reliable repairs.",

    commonIssuesText:
      "Mechanical issues often develop gradually and can impact drivability if ignored.",

    commonIssues: [
      "Engine performance and efficiency problems",
      "Brake system wear or failure",
      "Suspension and steering issues",
      "Cooling system malfunctions",
      "Unusual noises, vibrations, or warning lights",
    ],

    benefitsIntro:
      "Reliable mechanical repairs help extend the life of your vehicle.",

    benefits: [
      {
        img: benefit1,
        title: "Accurate Diagnostics",
        desc: "Modern tools help identify problems quickly and precisely.",
      },
      {
        img: benefit2,
        title: "Improved Performance",
        desc: "Restores smooth driving and engine efficiency.",
      },
      {
        img: benefit3,
        title: "Safety Assurance",
        desc: "Ensures critical systems function correctly.",
      },
      {
        img: benefit4,
        title: "Long-Term Reliability",
        desc: "Quality repairs reduce future breakdown risks.",
      },
    ],

    faqs: [
      {
        question: "Should minor mechanical issues be fixed early?",
        answer:
          "Yes, early repairs prevent major breakdowns and reduce long-term repair costs.",
      },
      {
        question: "Do you use diagnostic tools for repairs?",
        answer:
          "Yes, advanced diagnostic equipment helps us accurately identify and resolve mechanical problems.",
      },
      {
        question: "Are mechanical repairs covered by warranty?",
        answer:
          "Most mechanical repairs include a service warranty for added peace of mind.",
      },
    ],
  },
  {
    id: "performance-upgrades",
    title: "Performance Upgrades",
    icon: FaScrewdriverWrench,
    img: s5,
    description:
      "Enhance your car’s power, handling, and overall driving experience. We install quality upgrades designed for long-term performance.",
    overview:
      "Alliance Bodyshop provides performance upgrade solutions to enhance power, handling, and driving experience. We use high-quality components and expert installation to improve efficiency and responsiveness while maintaining reliability.",

    commonIssuesText:
      "Drivers often seek upgrades to improve performance, control, or fuel efficiency.",

    commonIssues: [
      "Low engine responsiveness and acceleration",
      "Poor handling or road stability",
      "Outdated performance components",
      "Inefficient fuel usage",
      "Lack of driving comfort and control",
    ],

    benefitsIntro:
      "Performance upgrades are designed to elevate your driving experience.",

    benefits: [
      {
        img: benefit1,
        title: "Enhanced Power",
        desc: "Upgrades improve acceleration and engine response.",
      },
      {
        img: benefit2,
        title: "Better Handling",
        desc: "Improved control and stability on the road.",
      },
      {
        img: benefit3,
        title: "Quality Components",
        desc: "Only reliable, tested parts are used.",
      },
      {
        img: benefit4,
        title: "Expert Installation",
        desc: "Ensures safety and long-term performance.",
      },
    ],

    faqs: [
      {
        question: "Are performance upgrades safe for daily driving?",
        answer:
          "Yes, when installed professionally using high-quality components, performance upgrades remain safe and reliable for daily use.",
      },
      {
        question: "Will upgrades affect fuel efficiency?",
        answer:
          "Some upgrades may improve efficiency, while others focus on power. We recommend solutions based on your driving needs.",
      },
      {
        question: "Can upgrades be customized?",
        answer:
          "Absolutely. Performance upgrades can be tailored according to your vehicle and driving preferences.",
      },
    ],
  },
  {
    id: "service-maintenance",
    title: "Service & Maintenance",
    icon: FaCar,
    img: s6,
    description:
      "Routine servicing to keep your vehicle running smoothly and efficiently. From oil changes to full inspections, we’ve got your car covered.",
    overview:
      "Regular servicing and maintenance at Alliance Bodyshop keeps your vehicle running efficiently and safely. Our comprehensive maintenance solutions help prevent unexpected breakdowns and extend the lifespan of your car.",

    commonIssuesText:
      "Skipping regular maintenance can lead to performance loss and costly repairs.",

    commonIssues: [
      "Low engine oil or fluid levels",
      "Worn-out filters and spark plugs",
      "Brake wear and reduced stopping performance",
      "Decreased fuel efficiency",
      "Battery and electrical system issues",
    ],

    benefitsIntro: "Routine maintenance ensures reliability and peace of mind.",

    benefits: [
      {
        img: benefit1,
        title: "Improved Efficiency",
        desc: "Keeps your engine and systems running smoothly.",
      },
      {
        img: benefit2,
        title: "Preventive Care",
        desc: "Early detection avoids major repairs.",
      },
      {
        img: benefit3,
        title: "Extended Vehicle Life",
        desc: "Regular service protects long-term value.",
      },
      {
        img: benefit4,
        title: "Safe Driving",
        desc: "Ensures all essential systems are functioning properly.",
      },
    ],

    faqs: [
      {
        question: "How often should I service my car?",
        answer:
          "Service intervals depend on mileage and manufacturer recommendations, but regular maintenance is always advised.",
      },
      {
        question: "What does routine maintenance include?",
        answer:
          "It includes oil changes, fluid checks, brake inspection, filter replacement, and overall vehicle inspection.",
      },
      {
        question: "Does regular servicing improve vehicle life?",
        answer:
          "Yes, consistent maintenance significantly extends vehicle lifespan and ensures reliable performance.",
      },
      {
        question: "Can maintenance prevent major repairs?",
        answer:
          "Absolutely. Preventive maintenance helps detect issues early and avoids costly future repairs.",
      },
    ],
  },
];
