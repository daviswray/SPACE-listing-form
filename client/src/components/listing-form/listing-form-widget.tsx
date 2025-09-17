import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { insertListingAgreementSchema, type InsertListingAgreement } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Save, Check, Send, Search, User } from "lucide-react";

import { FormProgress } from "./form-progress";
import { ContactInfoSection } from "./contact-info-section";
import { SecondSellerSection } from "./second-seller-section";
import { PropertyInfoSection } from "./property-info-section";
import { SkySlopeIntegrationSection } from "./skyslope-integration-section";
import { DatesSection } from "./dates-section";
import { FinancialSection } from "./financial-section";
import { OtherInfoSection } from "./other-info-section";
import { DocumentUploadSection } from "./document-upload-section";

const defaultValues: Partial<InsertListingAgreement> = {
  leadFirstName: "",
  leadLastName: "",
  leadEmail: "",
  leadPhone: "",
  primaryAgentId: "",
  agentAssistant: "",
  secondAgentFirstName: "",
  secondAgentLastName: "",
  secondAgentSplitAmount: "",
  transactionCoordinatorId: "",
  goesBy: "",
  entityName: "",
  coachName: "",
  coachPercentage: "",
  hasSecondSeller: false,
  secondSellerFirstName: "",
  secondSellerLastName: "",
  secondSellerPhone: "",
  secondSellerEmail: "",
  additionalEmails: [],
  postalCode: "",
  propertyAddress: "",
  propertyCity: "",
  propertyState: "",
  propertyType: "",
  vacant: false,
  yearBuilt: "",
  gateCode: "",
  mechanicalBoxCode: "",
  doorCode: "",
  mlsNumber: "",
  // SkySlope Integration Fields
  streetNo: "",
  streetName: "",
  sellerFirstName: "",
  sellerLastName: "",
  listingAgentName: "",
  listPrice: "",
  office: "",
  listingType: "",
  source: "",
  listingDate: "",
  expirationDate: "",
  listingCommission: "",
  additionalCommissionBreakdown: "",
  signedDate: "",
  signInstallDate: "",
  photographerDate: "",
  comingSoonDate: "",
  cancellationDate: "",
  commissionRate: "",
  lacPercentage: "",
  lacDollar: "",
  lptFeeAmount: "",
  transactionStage: "",
  mlsInstructions: "",
  handoffNotes: "",
  zillowLeadLink: "",
  zillowReviewLink: "",
  listingAgreementPdfPath: "",
};

export function ListingFormWidget() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "contact-info": true,
    "second-seller": false,
    "property-info": false,
    "skyslope-integration": false,
    "dates": false,
    "financial": false,
    "other-info": false,
    "document-upload": false,
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [contactId, setContactId] = useState<string>("");
  const [showContactSearch, setShowContactSearch] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertListingAgreement>({
    resolver: zodResolver(insertListingAgreementSchema),
    defaultValues,
    mode: "onBlur", // Enable real-time validation on blur
  });

  // Query to fetch contact form data from FUB
  const { data: contactFormData, isLoading: isLoadingContact } = useQuery<{
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
  }>({
    queryKey: ['/api/fub/contact-form-data', contactId],
    enabled: !!contactId,
  });

  // Auto-populate form when contact data is fetched
  useEffect(() => {
    if (contactFormData) {
      // Pre-fill contact info
      if (contactFormData.firstName) form.setValue('leadFirstName', contactFormData.firstName);
      if (contactFormData.lastName) form.setValue('leadLastName', contactFormData.lastName);
      if (contactFormData.email) form.setValue('leadEmail', contactFormData.email);
      if (contactFormData.phone) form.setValue('leadPhone', contactFormData.phone);
      
      // Pre-fill property address info if available
      if (contactFormData.address) form.setValue('propertyAddress', contactFormData.address);
      if (contactFormData.city) form.setValue('propertyCity', contactFormData.city);
      if (contactFormData.state) form.setValue('propertyState', contactFormData.state);
      if (contactFormData.postalCode) form.setValue('postalCode', contactFormData.postalCode);

      toast({
        title: "Contact Data Loaded",
        description: "Form has been pre-filled with contact information from Follow Up Boss.",
      });
    }
  }, [contactFormData, form, toast]);

  const createListingMutation = useMutation({
    mutationFn: async (data: InsertListingAgreement) => {
      const formData = new FormData();
      
      // Append all form fields
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (key === 'additionalEmails' && Array.isArray(value)) {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, String(value));
          }
        }
      });

      // Append file if uploaded
      if (uploadedFile) {
        formData.append('listingAgreementPdf', uploadedFile);
      }

      const response = await apiRequest("POST", "/api/listing-agreements", formData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Listing agreement submitted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/listing-agreements"] });
      form.reset();
      setUploadedFile(null);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit listing agreement",
        variant: "destructive",
      });
    },
  });

  const toggleSection = (sectionKey: string) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const validateForm = async () => {
    const isValid = await form.trigger();
    const errors = form.formState.errors;
    const errorCount = Object.keys(errors).length;
    
    if (isValid && errorCount === 0) {
      toast({
        title: "Validation Passed",
        description: "All required fields are filled correctly!",
      });
    } else {
      toast({
        title: "Validation Failed",
        description: `Please fix ${errorCount} error(s) before submitting.`,
        variant: "destructive",
      });
    }
  };

  const saveDraft = () => {
    const formData = form.getValues();
    localStorage.setItem('listingFormDraft', JSON.stringify(formData));
    toast({
      title: "Draft Saved",
      description: "Your progress has been saved locally.",
    });
  };

  const onSubmit = (data: InsertListingAgreement) => {
    createListingMutation.mutate(data);
  };

  const formValues = form.watch();
  const completedFields = Object.values(formValues).filter(value => {
    if (typeof value === 'string') return value.trim() !== "";
    if (typeof value === 'boolean') return true; // boolean fields are always "complete"
    if (Array.isArray(value)) return value.length > 0;
    return value !== null && value !== undefined;
  }).length;
  const totalFields = Object.keys(defaultValues).length;
  const progressPercentage = Math.round((completedFields / totalFields) * 100);

  return (
    <>
      {/* Form Header with Progress */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h1 className="text-2xl font-semibold text-foreground mb-2">
            Listing Agreement Form
          </h1>
          <p className="text-muted-foreground mb-6">
            Complete all required sections to process your listing agreement
          </p>
          
          <FormProgress 
            completionPercentage={progressPercentage}
            openSections={openSections}
          />

          {/* FUB Contact Auto-Population */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-medium text-foreground">Auto-Populate from Follow Up Boss</h3>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowContactSearch(!showContactSearch)}
                data-testid="button-toggle-contact-search"
              >
                <Search className="mr-2 h-4 w-4" />
                {showContactSearch ? 'Hide' : 'Search Contact'}
              </Button>
            </div>
            
            {showContactSearch && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter FUB Contact ID"
                    value={contactId}
                    onChange={(e) => setContactId(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    data-testid="input-contact-id"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      if (contactId.trim()) {
                        // Trigger the query by setting a non-empty contactId
                        setContactId(contactId.trim());
                      }
                    }}
                    disabled={!contactId.trim() || isLoadingContact}
                    data-testid="button-load-contact"
                  >
                    {isLoadingContact ? 'Loading...' : 'Load Contact'}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Enter a Follow Up Boss Contact ID to auto-populate the form with contact and property information.
                  <br />
                  <strong>Note:</strong> Required fields (*) will still need your confirmation even if pre-filled.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          
          <ContactInfoSection 
            form={form}
            isOpen={openSections["contact-info"]}
            onToggle={() => toggleSection("contact-info")}
            sectionNumber={1}
          />

          <SecondSellerSection 
            form={form}
            isOpen={openSections["second-seller"]}
            onToggle={() => toggleSection("second-seller")}
            sectionNumber={2}
          />

          <PropertyInfoSection 
            form={form}
            isOpen={openSections["property-info"]}
            onToggle={() => toggleSection("property-info")}
            sectionNumber={3}
          />

          <SkySlopeIntegrationSection 
            form={form}
            isOpen={openSections["skyslope-integration"]}
            onToggle={() => toggleSection("skyslope-integration")}
            sectionNumber={4}
          />

          <DatesSection 
            form={form}
            isOpen={openSections["dates"]}
            onToggle={() => toggleSection("dates")}
            sectionNumber={5}
          />

          <FinancialSection 
            form={form}
            isOpen={openSections["financial"]}
            onToggle={() => toggleSection("financial")}
            sectionNumber={6}
          />

          <OtherInfoSection 
            form={form}
            isOpen={openSections["other-info"]}
            onToggle={() => toggleSection("other-info")}
            sectionNumber={7}
          />

          <DocumentUploadSection 
            form={form}
            isOpen={openSections["document-upload"]}
            onToggle={() => toggleSection("document-upload")}
            sectionNumber={8}
            uploadedFile={uploadedFile}
            setUploadedFile={setUploadedFile}
          />

          {/* Form Actions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={saveDraft}
                  data-testid="button-save-draft"
                >
                  <Save className="mr-2 h-4 w-4" />
                  Save as Draft
                </Button>
                
                <div className="flex gap-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={validateForm}
                    data-testid="button-validate"
                  >
                    <Check className="mr-2 h-4 w-4" />
                    Validate Form
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createListingMutation.isPending}
                    data-testid="button-submit"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {createListingMutation.isPending ? "Submitting..." : "Submit Listing Agreement"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

        </form>
      </Form>
    </>
  );
}
