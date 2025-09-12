import { Progress } from "@/components/ui/progress";

interface FormProgressProps {
  completionPercentage: number;
  openSections: Record<string, boolean>;
}

const sections = [
  { key: "contact-info", label: "Contact" },
  { key: "second-seller", label: "Second Seller" },
  { key: "property-info", label: "Property" },
  { key: "dates", label: "Dates" },
  { key: "financial", label: "Financial" },
  { key: "other-info", label: "Other" },
  { key: "document-upload", label: "Documents" },
];

export function FormProgress({ completionPercentage, openSections }: FormProgressProps) {
  return (
    <div>
      <div className="flex justify-between text-sm text-muted-foreground mb-2">
        <span>Form Progress</span>
        <span data-testid="text-completion-percentage">{completionPercentage}%</span>
      </div>
      
      <Progress value={completionPercentage} className="mb-4" data-testid="progress-bar" />
      
      {/* Section Indicators */}
      <div className="flex justify-between text-xs">
        {sections.map((section, index) => (
          <div key={section.key} className="flex flex-col items-center">
            <div 
              className={`w-3 h-3 rounded-full mb-1 ${
                openSections[section.key] ? 'bg-primary' : 'bg-muted'
              }`}
              data-testid={`indicator-${section.key}`}
            />
            <span className="text-center">{section.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
