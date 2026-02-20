import { TeacherType } from "@/types";
import Link from "next/link";

const TeachersPage = async () => {
  const res = await fetch("http://localhost:3000/api/teachers");
  const results: { teachers: TeacherType[] } = await res.json();

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-semibold text-primary">Teachers</h1>

        {results.teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-card text-card-foreground border border-border rounded-lg p-4 shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between">
              <Link
                href={`/teachers/${teacher.id}`}
                className="text-lg font-medium underline cursor-pointer"
              >
                {teacher.name}
              </Link>
              <span className="text-sm text-muted-foreground">
                {teacher.yearsOfExperience} years
              </span>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Subject:</span>{" "}
                {teacher.subject}
              </p>
              <p>
                <span className="font-medium text-foreground">Email:</span>{" "}
                {teacher.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeachersPage;
