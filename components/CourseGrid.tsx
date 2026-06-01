import { getCourses } from "@/lib/courses";
import { CourseCard } from "./CourseCard";
import { BentoItem } from "./BentoGrid";

export async function CourseGrid() {
  const courses = await getCourses();
  return (
    <>
      {courses.map((course, i) => (
        <BentoItem key={course.id}>
          <CourseCard course={course} index={i} colorIndex={i} />
        </BentoItem>
      ))}
    </>
  );
}