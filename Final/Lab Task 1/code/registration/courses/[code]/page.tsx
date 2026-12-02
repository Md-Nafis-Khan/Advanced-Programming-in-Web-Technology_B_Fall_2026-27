import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((item) => item.code.replace(" ", "-") === code);
  if (!course) notFound();
  const missing = course.prereq.find((item) => !student.completed.includes(item));
  return (
    <>
      <div className="page-heading"><p className="eyebrow">COURSE DETAILS</p><h1>{course.code}</h1><p className="muted">Full information for the selected course.</p></div>
      <section className="panel detail-panel"><div><p className="eyebrow">COURSE NAME</p><h2>{course.name}</h2></div><div className="detail-grid"><div><span>Course code</span><strong>{course.code}</strong></div><div><span>Credits</span><strong>{course.credits}</strong></div><div><span>Prerequisite</span><strong>{course.prereq.length ? course.prereq.join(", ") : "None"}</strong></div><div><span>Seats</span><strong>{course.enrolled} / {MAX_SEATS}</strong></div></div>
        <div className={missing ? "eligibility eligibility-no" : "eligibility eligibility-yes"}>{missing ? `Not eligible: missing ${missing}` : "Eligible: all prerequisites completed"}</div>
        <Link href="/registration/courses" className="back-link">← Back to all courses</Link>
      </section>
    </>
  );
}
