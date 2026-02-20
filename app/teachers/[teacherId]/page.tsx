import { StudentType } from "@/types";

const SpecificStudentsPage = async ({
  params,
}: {
  params: Promise<{ teacherId: string }>;
}) => {
  const { teacherId } = await params;

  const res = await fetch(
    `http://localhost:3000/api/teachers/${teacherId}/students`,
  );

  const results: { students: StudentType[] } = await res.json();

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-semibold text-primary">
          Students for Teacher #{teacherId}
        </h1>

        {results.students.length === 0 && (
          <div className="bg-card border border-border rounded-lg p-4 text-muted-foreground">
            No students found for this teacher.
          </div>
        )}

        {results.students.map((student) => (
          <div
            key={student.id}
            className="bg-card text-card-foreground border border-border rounded-lg p-4 shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">{student.name}</h2>
              <span className="text-sm text-muted-foreground">
                Age {student.age}
              </span>
            </div>

            <div className="text-sm text-muted-foreground space-y-1">
              <p>
                <span className="font-medium text-foreground">Grade:</span>{" "}
                {student.grade}
              </p>
              <p>
                <span className="font-medium text-foreground">Teacher ID:</span>{" "}
                {student.teacherId}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpecificStudentsPage;
