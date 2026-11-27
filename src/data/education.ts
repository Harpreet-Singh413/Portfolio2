export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  metric: string;
  metricLabel: string;
  notes?: string;
}

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Netaji Subhas University",
    period: "2024–2027",
    metric: "8.9 / 10",
    metricLabel: "CGPA (Last Semester)",
    notes: "Core coursework in Computer Science, Database Management, and Object-Oriented Engineering."
  },
  {
    degree: "Class 12 – CBSE",
    institution: "Jusco School Kadma, Jamshedpur",
    period: "2024",
    metric: "77.4%",
    metricLabel: "Aggregate Score"
  },
  {
    degree: "Class 10 – CBSE",
    institution: "Jusco School Kadma, Jamshedpur",
    period: "2022",
    metric: "89.2%",
    metricLabel: "Aggregate Score"
  }
];
