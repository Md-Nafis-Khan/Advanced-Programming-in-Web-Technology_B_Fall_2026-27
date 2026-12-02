import Link from "next/link";
import { student } from "./data";

export default function RegistrationHome() {
  const missingPrerequisite = "CSC 2106";

  return (
    <section className="registration-home">
      <h1>Course Registration</h1>
      <p>Student Name: {student.name}</p>
      <p>Student ID: {student.id}</p>
      <p>Completed Courses: {student.completed.join(", ")}</p>

      <p className="validation-error">
        Cannot take CSC 2211. Prerequisite not completed: {missingPrerequisite}.
      </p>

      <div className="home-links">
        <Link href="/registration/courses">View Courses</Link>
        <Link href="/registration/register">Register / Drop Courses</Link>
      </div>
    </section>
  );
}
