import React from "react";

interface StatCardProps {
  label: string;
  value: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value }) => {
  return (
    <div className="bg-[#AFC7C3] p-6 rounded-lg shadow-md flex flex-col justify-center">
      <span className="text-xl font-medium mb-4">{label}</span>
      <span className="text-4xl font-bold text-gray-800">{value}</span>
    </div>
  );
};

export default StatCard;