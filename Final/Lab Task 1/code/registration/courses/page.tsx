import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <>
      <div className="page-heading"><p className="eyebrow">SEMESTER OFFERINGS</p><h1>Offered courses</h1><p className="muted">Browse all {initialCourses.length} courses available this semester.</p></div>
      <div className="panel table-panel"><div className="table-scroll"><table><thead><tr><th>Course</th><th>Credits</th><th>Prerequisite</th><th>Seats</th><th>Status</th></tr></thead><tbody>
        {initialCourses.map((course) => <tr key={course.code}><td><Link className="course-link" href={`/registration/courses/${course.code.replace(" ", "-")}`}><strong>{course.code}</strong><span>{course.name}</span></Link></td><td>{course.credits}</td><td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td><td>{course.enrolled} / {MAX_SEATS}</td><td>{course.enrolled === MAX_SEATS ? <span className="status status-full">FULL</span> : <span className="status status-open">{MAX_SEATS - course.enrolled} seats left</span>}</td></tr>)}
      </tbody></table></div></div>
    </>
  );
}
