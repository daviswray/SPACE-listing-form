import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown, Plus } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface SecondSellerSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
}

export function SecondSellerSection({ form, isOpen, onToggle, sectionNumber }: SecondSellerSectionProps) {
  const [additionalEmailFields, setAdditionalEmailFields] = useState<string[]>([""]);
  const hasSecondSeller = form.watch("hasSecondSeller");

  const addEmailField = () => {
    setAdditionalEmailFields(prev => [...prev, ""]);
  };

  const updateAdditionalEmail = (index: number, value: string) => {
    const currentEmails = form.getValues("additionalEmails") || [];
    const newEmails = [...currentEmails];
    newEmails[index] = value;
    form.setValue("additionalEmails", newEmails);
  };

  return (
    <Card>
      <div className="p-4 border-b border-border">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-second-seller"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <h2 className="text-lg font-semibold text-foreground">Second Seller Information</h2>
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
            
            {/* Conditional Logic Trigger */}
            <div className="mb-6">
              <FormField
                control={form.control}
                name="hasSecondSeller"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Is there a second seller?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={(value) => field.onChange(value === "yes")}
                        value={field.value ? "yes" : "no"}
                        className="flex space-x-4"
                        data-testid="radio-has-second-seller"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="second-seller-yes" />
                          <Label htmlFor="second-seller-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="second-seller-no" />
                          <Label htmlFor="second-seller-no">No</Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Conditional Fields */}
            {hasSecondSeller && (
              <div className="space-y-6" data-testid="second-seller-fields">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-md font-medium text-foreground mb-4">Second Contact Details</h3>
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="secondSellerFirstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="First Name" {...field} value={field.value || ""} data-testid="input-second-seller-first-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="secondSellerLastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Last Name" {...field} value={field.value || ""} data-testid="input-second-seller-last-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="secondSellerPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="Phone Number" {...field} value={field.value || ""} data-testid="input-second-seller-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="secondSellerEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="Email Address" {...field} value={field.value || ""} data-testid="input-second-seller-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-md font-medium text-foreground mb-4">Additional Seller Emails</h3>
                    <div className="space-y-3">
                      {additionalEmailFields.map((_, index) => (
                        <div key={index}>
                          <Input
                            type="email"
                            placeholder={`Additional Email ${index + 1}`}
                            onChange={(e) => updateAdditionalEmail(index, e.target.value)}
                            data-testid={`input-additional-email-${index}`}
                          />
                        </div>
                      ))}
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm"
                        onClick={addEmailField}
                        className="text-primary hover:text-primary/80"
                        data-testid="button-add-email"
                      >
                        <Plus className="mr-1 h-4 w-4" />
                        Add Another Email
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
