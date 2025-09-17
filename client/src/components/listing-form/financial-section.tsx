import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface FinancialSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
}

export function FinancialSection({ form, isOpen, onToggle, sectionNumber }: FinancialSectionProps) {
  return (
    <Card>
      <div className="p-4 border-b border-border">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-financial"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <h2 className="text-lg font-semibold text-foreground">Financial Information</h2>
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
            <div className="space-y-8">
              
              {/* SkySlope Listing/Office Information */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4">
                  Listing / Office (SkySlope) <span className="text-red-500">*</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="listPrice"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>List Price <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="500000" 
                            step="0.01"
                            {...field} 
                            value={field.value || ""} 
                            data-testid="input-list-price" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="office"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Office <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="Office Name" {...field} value={field.value || ""} data-testid="input-office" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="listingType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="Listing Type" {...field} value={field.value || ""} data-testid="input-listing-type" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="source"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Source <span className="text-red-500">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="Lead Source" {...field} value={field.value || ""} data-testid="input-source" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Commission Information */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4">Commission Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
                  <FormField
                    control={form.control}
                    name="commissionRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Commission Rate (%)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0.0" 
                            min="0" 
                            max="20" 
                            step="0.1"
                            {...field} 
                            data-testid="input-commission-rate"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="lacPercentage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>LAC Percentage (%)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0.0" 
                            min="0" 
                            max="100" 
                            step="0.1"
                            {...field} 
                            data-testid="input-lac-percentage"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="lacDollar"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>LAC Dollar Amount ($)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0" 
                            min="0" 
                            step="100"
                            {...field} 
                            value={field.value || ""}
                            data-testid="input-lac-dollar"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="lptFeeAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>LPT Fee Amount ($)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0" 
                            min="0" 
                            step="1"
                            {...field} 
                            value={field.value || ""}
                            data-testid="input-lpt-fee"
                          />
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