interface MemberCardProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  name: string;
}

const ActivityMembersCard: React.FC<MemberCardProps> = ({
  icon: Icon,
  title,
  name,
}) => {
  return (
    <div className="flex flex-row gap-3 items-center bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg hover:border-red-100 transition-all duration-300">
      <div className="flex-shrink-0 bg-red-50 p-3 rounded-lg">
        <Icon className="h-6 w-6 text-red-600" />
      </div>
      <div className="flex flex-col text-left">
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-gray-600">{name}</p>
      </div>
    </div>
  );
};

export default ActivityMembersCard;
