import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export function SkillCard({ title, icon: Icon, skills }: SkillCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 backdrop-blur-sm bg-card/80 border-muted/40 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {skills.map((skill, index) => (
            <li key={index} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-muted-foreground">{skill}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}