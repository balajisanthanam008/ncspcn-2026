import { GlassCard } from "./GlassCard";

interface CommitteeCardProps {
  name: string;
  position: string;
  company: string;
  profileUrl?: string;
}

export function CommitteeCard({ name, position, company, profileUrl }: CommitteeCardProps) {
  return (
    <GlassCard className="flex flex-col items-center justify-center text-center p-6 h-[200px]">
      <div className="flex flex-col items-center space-y-2 mb-4">
        <h4 className="text-xl font-bold text-white">{name}</h4>
        <p className="text-gray-400 text-sm">{position}</p>
        <p className="text-gray-500 text-sm">{company}</p>
      </div>
      {profileUrl && (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center text-sm border border-blue-600 text-blue-400 hover:bg-blue-900/20 transition-all duration-300 rounded-md px-3 py-1.5"
        >
          View Profile
        </a>
      )}
    </GlassCard>
  );
}
