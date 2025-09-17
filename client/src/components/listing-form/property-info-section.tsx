import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface PropertyInfoSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
}

export function PropertyInfoSection({ form, isOpen, onToggle, sectionNumber }: PropertyInfoSectionProps) {
  return (
    <Card>
      <div className="p-4 border-b border-border">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-property-info"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <h2 className="text-lg font-semibold text-foreground">Address & Property Information</h2>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="md:col-span-2">
                <h3 className="text-md font-medium text-foreground mb-4">Property Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <FormField
                    control={form.control}
                    name="streetNo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street No. <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="123" {...field} value={field.value || ""} data-testid="input-street-no" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="streetName"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Street Name <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="Main Street" {...field} value={field.value || ""} data-testid="input-street-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="postalCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Postal Code <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="12345" {...field} value={field.value || ""} data-testid="input-postal-code" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="propertyAddress"
                    render={({ field }) => (
                      <FormItem className="md:col-span-4">
                        <FormLabel>Full Street Address (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main Street (auto-filled from above)" {...field} value={field.value || ""} data-testid="input-property-address" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="propertyCity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl>
                          <Input placeholder="City" {...field} value={field.value || ""} data-testid="input-property-city" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="propertyState"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>State</FormLabel>
                        <FormControl>
                          <Input placeholder="State" {...field} value={field.value || ""} data-testid="input-property-state" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-md font-medium text-foreground mb-4">Basic Property Details</h3>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="propertyType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Property Type</FormLabel>
                        <FormControl>
                          <Input placeholder="Property Type" {...field} value={field.value || ""} data-testid="input-property-type" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="vacant"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Is Property Vacant?</FormLabel>
                        <FormControl>
                          <Select 
                            onValueChange={(value) => field.onChange(value === "true")} 
                            value={field.value === true ? "true" : field.value === false ? "false" : ""}
                            data-testid="select-vacant"
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Is Property Vacant?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="true">Yes</SelectItem>
                              <SelectItem value="false">No</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="yearBuilt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Year Built</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Year Built" 
                            min="1800" 
                            max="2024"
                            {...field} 
                            value={field.value || ""}
                            data-testid="input-year-built"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-md font-medium text-foreground mb-4">Access Information</h3>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="gateCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gate Code</FormLabel>
                        <FormControl>
                          <Input placeholder="Gate Code" {...field} value={field.value || ""} data-testid="input-gate-code" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="mechanicalBoxCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mechanical Box Code</FormLabel>
                        <FormControl>
                          <Input placeholder="Mechanical Box Code" {...field} value={field.value || ""} data-testid="input-mechanical-box-code" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="doorCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Door Code</FormLabel>
                        <FormControl>
                          <Input placeholder="Door Code" {...field} value={field.value || ""} data-testid="input-door-code" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="mlsNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>MLS Number</FormLabel>
                        <FormControl>
                          <Input placeholder="MLS Number" {...field} value={field.value || ""} data-testid="input-mls-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
