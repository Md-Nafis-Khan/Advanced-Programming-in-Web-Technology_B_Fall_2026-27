"use client";

import { useState } from "react";
import { Course, initialCourses, student, MAX_CREDITS, MAX_SEATS } from "../data";

type Notice = { text: string; type: "success" | "error" } | null;

function CourseRow({ course, onTake, taken }: { course: Course; onTake: (code: string) => void; taken: boolean }) {
  return <tr><td><strong>{course.code}</strong><span className="table-subtitle">{course.name}</span></td><td>{course.credits}</td><td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td><td>{course.enrolled}/{MAX_SEATS}</td><td>{course.enrolled === MAX_SEATS ? <span className="status status-full">FULL</span> : <span className="status status-open">{MAX_SEATS - course.enrolled} left</span>}</td><td><button className="button button-small" onClick={() => onTake(course.code)} disabled={taken || course.enrolled === MAX_SEATS}>{taken ? "Taken" : "Take"}</button></td></tr>;
}

function RegisteredList({ courses, onDrop }: { courses: Course[]; onDrop: (code: string) => void }) {
  const total = courses.reduce((sum, course) => sum + course.credits, 0);
  return <section className="panel registered-panel"><div className="section-heading"><div><p className="eyebrow">YOUR SEMESTER</p><h2>Registered courses</h2></div><div className="credit-total"><strong>{total}</strong><span> / {MAX_CREDITS} credits</span></div></div>
    {courses.length === 0 ? <p className="empty-state">No courses registered yet. Choose a course above to get started.</p> : <div className="registered-list">{courses.map((course) => <div className="registered-item" key={course.code}><div><strong>{course.code}</strong><span>{course.name} · {course.credits} credits</span></div><button className="button button-drop" onClick={() => onDrop(course.code)}>Drop</button></div>)}</div>}
  </section>;
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses.map((course) => ({ ...course })));
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Notice>(null);
  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function takeCourse(code: string) {
    const course = courses.find((item) => item.code === code);
    if (!course) return;
    if (registered.some((item) => item.code === code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }
    const missing = course.prereq.find((item) => !student.completed.includes(item));
    if (missing) {
      setMessage({ text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`, type: "error" });
      return;
    }
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({ text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`, type: "error" });
      return;
    }
    setRegistered((current) => [...current, course]);
    setCourses((current) => current.map((item) => item.code === code ? { ...item, enrolled: item.enrolled + 1 } : item));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function dropCourse(code: string) {
    setRegistered((current) => current.filter((course) => course.code !== code));
    setCourses((current) => current.map((course) => course.code === code ? { ...course, enrolled: course.enrolled - 1 } : course));
    setMessage({ text: `${code} dropped successfully.`, type: "success" });
  }

  return <>
    <div className="page-heading"><p className="eyebrow">BUILD YOUR SEMESTER</p><h1>Course registration</h1><p className="muted">Select courses that fit your prerequisites and credit limit.</p></div>
    <section className="panel student-strip"><div><span>Student</span><strong>{student.name}</strong></div><div><span>ID</span><strong>{student.id}</strong></div><div><span>Completed courses</span><strong>{student.completed.join(" · ")}</strong></div><div><span>Credits available</span><strong>{MAX_CREDITS - totalCredits} / {MAX_CREDITS}</strong></div></section>
    {message && <div role="status" className={`message message-${message.type}`}>{message.text}</div>}
    <section className="panel table-panel"><div className="panel-title"><div><p className="eyebrow">COURSE CATALOG</p><h2>Available courses</h2></div><span className="muted">{courses.length} courses</span></div><div className="table-scroll"><table><thead><tr><th>Course</th><th>Credits</th><th>Prerequisite</th><th>Seats</th><th>Status</th><th>Action</th></tr></thead><tbody>{courses.map((course) => <CourseRow key={course.code} course={course} onTake={takeCourse} taken={registered.some((item) => item.code === course.code)} />)}</tbody></table></div></section>
    <RegisteredList courses={registered} onDrop={dropCourse} />
  </>;
}
