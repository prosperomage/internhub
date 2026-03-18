import { companies } from "../data";
import Card from "./ui/Card";

const Body = () => {
  return (
    <div>
      <section className="bg-linear-to-br from-primary/5 to-accent/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Start your siwes journey with top companies!
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Browse top companies offering internships across diverse fields.
              Apply now and kickstart your career journey.
              
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 mt-10 lg:grid-cols-3 gap-6">
        {companies.map((siwes, index) => (
          <Card
            key={index}
            name={siwes.name}
            address={siwes.address}
            hiring={siwes.hiring}
            stipend={siwes.stipend}
            eligibleStudents={siwes.eligibleStudents}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
