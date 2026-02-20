import { MapPin, Users } from "lucide-react";
import Button from "./Button";
import React from "react";


interface CompanyCardProps {
  name: string;
  address: string;
  hiring: number;
  stipend: string;
  eligibleStudents: string[];
}

const Card = ({
  name,
  address,
  hiring,
  stipend,
  eligibleStudents,
}: CompanyCardProps) => {
  const [isApplying, setIsApplying] = React.useState(false);

  const handleClick = () => {
    console.log("you have applied");
    setIsApplying(true);

    setTimeout(() => {
      setIsApplying(false);
      alert("You have successfully applied for this internship!");
    }, 2000);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <MapPin className="w-4 h-4" />
          <span>{address}</span>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Open Positions</p>
            <p className="font-semibold text-foreground">{hiring}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Monthly Stipend</p>
            <p className="font-semibold text-foreground">{stipend}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase">
          Eligible Programs
        </p>
        <div className="flex flex-wrap gap-2 h-14 items-center">
          {eligibleStudents.map((program) => (
            <span 
              key={program}
              className="bg-secondary text-secondary-foreground text-center text-xs px-3 py-1 rounded-full"
            >
              {program}
            </span>
          ))}
        </div>
      </div>
      
      <Button
        label="Apply Now"
        className="w-full mt-4 cursor-pointer bg-blue-500 text-center text-primary-foreground font-medium py-2 rounded-lg hover:opacity-90 transition-opacity"
        onClick={handleClick}
        loading={isApplying}
      />
    </div>
  );
};

export default Card;
