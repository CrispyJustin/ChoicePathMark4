import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { PathTrack } from "@/components/PathTrack";
import { AppNav } from "@/components/AppNav";

export const Route = createFileRoute("/student/$id")({
  component: StudentDetail,
});

function StudentDetail() {
  const { id } = Route.useParams();
  const store = useStore();
  const navigate = useNavigate();
  const student = store.students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="min-h-screen bg-background">
        <AppNav />
        <main className="max-w-3xl mx-auto p-6 text-center">
          <p className="text-lg mb-4">Student not found.</p>
          <Link to="/" className="px-4 py-2 rounded-md bg-primary text-primary-foreground">Back</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppNav />
      <main className="max-w-5xl mx-auto p-4 sm:p-6">
        <div className="flex items-center gap-4 mb-6">
          {student.avatar.startsWith("data:") || student.avatar.startsWith("http") ? (
            <img src={student.avatar} alt={student.name} className="h-20 w-20 rounded-full object-cover border-2" />
          ) : (
            <span className="text-7xl">{student.avatar}</span>
          )}
          <h1 className="text-4xl font-extrabold">{student.name}</h1>
        </div>

        <div className="bg-card rounded-2xl border-2 p-4 sm:p-6 mb-6">
          <PathTrack student={student} pathLength={10} themeId={store.theme} size="lg" />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <button
            onClick={() => store.moveStudent(student.id, 1)}
            className="py-8 rounded-2xl bg-[var(--good)] text-white text-3xl font-extrabold shadow-lg active:scale-95 transition-transform"
          >
            ✓ Green Choice
          </button>
          <button
            onClick={() => store.moveStudent(student.id, -1)}
            className="py-8 rounded-2xl bg-[var(--bad)] text-white text-3xl font-extrabold shadow-lg active:scale-95 transition-transform"
          >
            ✗ Red Choice
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => store.resetStudent(student.id)}
            className="py-4 rounded-xl bg-muted text-foreground font-bold border-2"
          >
            Reset
          </button>
          <button
            onClick={() => navigate({ to: "/" })}
            className="py-4 rounded-xl bg-secondary text-secondary-foreground font-bold border-2"
          >
            Back
          </button>
        </div>

        <div className="mt-4">
          <button
            onClick={() => {
              store.setSelectedStudent(student.id);
              navigate({ to: "/present" });
            }}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold"
          >
            📺 Show in Presentation View
          </button>
        </div>
      </main>
    </div>
  );
}
