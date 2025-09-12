import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown, CloudUpload, FileText, X, Info } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";
import { useRef } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface DocumentUploadSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
  uploadedFile: File | null;
  setUploadedFile: (file: File | null) => void;
}

export function DocumentUploadSection({ 
  form, 
  isOpen, 
  onToggle, 
  sectionNumber, 
  uploadedFile, 
  setUploadedFile 
}: DocumentUploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        setUploadedFile(file);
        form.setValue("listingAgreementPdfPath", file.name);
      } else {
        alert("Please select a PDF file only.");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    form.setValue("listingAgreementPdfPath", "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card>
      <div className="p-4 border-b border-border">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-document-upload"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <h2 className="text-lg font-semibold text-foreground">Document Upload</h2>
          </div>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>
      </div>
      
      <Collapsible open={isOpen}>
        <CollapsibleContent>
          <CardContent className="p-6">
            <div className="bg-muted border-2 border-dashed border-border rounded-lg p-8 text-center">
              <div className="mb-4">
                <CloudUpload className="mx-auto h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">Upload Listing Agreement PDF</h3>
              <p className="text-muted-foreground mb-4">Drag and drop your PDF file here, or click to browse</p>
              
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
                data-testid="input-file-upload"
              />
              
              <Button 
                type="button" 
                onClick={triggerFileSelect}
                className="inline-flex items-center"
                data-testid="button-choose-file"
              >
                <CloudUpload className="mr-2 h-4 w-4" />
                Choose PDF File
              </Button>
              
              {uploadedFile && (
                <div className="mt-4" data-testid="uploaded-file-display">
                  <div className="bg-accent rounded-md p-3 flex items-center justify-between max-w-sm mx-auto">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-destructive mr-2" />
                      <span className="text-sm font-medium text-accent-foreground" data-testid="text-uploaded-filename">
                        {uploadedFile.name}
                      </span>
                    </div>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      onClick={removeFile}
                      className="h-auto p-1"
                      data-testid="button-remove-file"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 text-sm text-muted-foreground flex items-start">
              <Info className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
              <span>Maximum file size: 10MB. Only PDF files are accepted.</span>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
