interface Session {
  label: string;
  color: string;
  time: string;
}

interface CardTimeTableProps {
  day: string;
  sessions: Session[];
}

export default function CardTimeTable({ day, sessions }: CardTimeTableProps) {
  return (
    <div className="bg-gray-50 p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
      <h3 className="text-lg font-semibold mb-3">{day}</h3>
      <div className="space-y-2">
        {sessions.map((session, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-2 bg-white rounded-md border border-gray-200"
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`px-2 py-1 text-sm font-medium rounded-full ${session.color}`}
              >
                {session.label}
              </span>
              <p className="text-md text-gray-600">{session.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
