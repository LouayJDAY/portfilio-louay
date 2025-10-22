import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface ExperienceCardProps {
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: string[];
  technologies?: string[];
}

export function ExperienceCard({ 
  company, 
  position, 
  period, 
  description, 
  achievements,
  technologies 
}: ExperienceCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 backdrop-blur-sm bg-card/80 border-muted/40 hover:border-primary/20">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div>
            <CardTitle>{position}</CardTitle>
            <CardDescription className="mt-1">{company}</CardDescription>
          </div>
          <Badge variant="outline" className="w-fit">{period}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{description}</p>
        
        {achievements.length > 0 && (
          <div>
            <h4 className="mb-2">Réalisations :</h4>
            <ul className="space-y-1">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-muted-foreground">{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {technologies.map((tech, index) => (
              <Badge key={index} variant="secondary">{tech}</Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}