import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown, Building2 } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface SkySlopeIntegrationSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
}

export function SkySlopeIntegrationSection({ form, isOpen, onToggle, sectionNumber }: SkySlopeIntegrationSectionProps) {
  return (
    <Card>
      <div className="p-4 border-b border-border bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-skyslope-integration"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-blue-600 text-white' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-foreground">SkySlope Integration</h2>
              <span className="text-sm font-medium text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full">Required</span>
            </div>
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
            <div className="space-y-6">
              
              {/* Address / Property Section */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4 flex items-center gap-2">
                  Address / Property
                  <span className="text-xs text-red-500">* Required</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="streetNo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Street No. <span className="text-red-500">*</span>
                        </FormLabel>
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
                        <FormLabel className="flex items-center gap-1">
                          Street Name <span className="text-red-500">*</span>
                        </FormLabel>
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
                        <FormLabel className="flex items-center gap-1">
                          Postal Code <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="12345" {...field} value={field.value || ""} data-testid="input-postal-code-skyslope" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* People Section */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4 flex items-center gap-2">
                  People
                  <span className="text-xs text-red-500">* Required</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="sellerFirstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Seller's First Name <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} value={field.value || ""} data-testid="input-seller-first-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="sellerLastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Seller's Last Name <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} value={field.value || ""} data-testid="input-seller-last-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="listingAgentName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Listing Agent Name <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Agent Name" {...field} value={field.value || ""} data-testid="input-listing-agent-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Listing / Office Section */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4 flex items-center gap-2">
                  Listing / Office
                  <span className="text-xs text-red-500">* Required</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="listPrice"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          List Price <span className="text-red-500">*</span>
                        </FormLabel>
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
                        <FormLabel className="flex items-center gap-1">
                          Office <span className="text-red-500">*</span>
                        </FormLabel>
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
                        <FormLabel className="flex items-center gap-1">
                          Type <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value || ""} data-testid="select-listing-type">
                            <SelectTrigger>
                              <SelectValue placeholder="Select listing type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Exclusive Right to Sell">Exclusive Right to Sell</SelectItem>
                              <SelectItem value="Exclusive Agency">Exclusive Agency</SelectItem>
                              <SelectItem value="Open Listing">Open Listing</SelectItem>
                              <SelectItem value="Net Listing">Net Listing</SelectItem>
                            </SelectContent>
                          </Select>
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
                        <FormLabel className="flex items-center gap-1">
                          Source <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value || ""} data-testid="select-source">
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Referral">Referral</SelectItem>
                              <SelectItem value="Cold Call">Cold Call</SelectItem>
                              <SelectItem value="Website">Website</SelectItem>
                              <SelectItem value="Social Media">Social Media</SelectItem>
                              <SelectItem value="Direct Mail">Direct Mail</SelectItem>
                              <SelectItem value="Past Client">Past Client</SelectItem>
                              <SelectItem value="Open House">Open House</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Dates & Commission Section */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4 flex items-center gap-2">
                  Dates & Commission
                  <span className="text-xs text-red-500">* Required</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="listingDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Listing Date <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            {...field} 
                            value={field.value || ""} 
                            data-testid="input-listing-date" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="expirationDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Expiration Date <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            {...field} 
                            value={field.value || ""} 
                            data-testid="input-expiration-date" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="listingCommission"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1">
                          Listing Commission (%) <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="6.00" 
                            step="0.01"
                            min="0"
                            max="100"
                            {...field} 
                            value={field.value || ""} 
                            data-testid="input-listing-commission" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Additional Commission Breakdown Section */}
              <div>
                <h3 className="text-md font-medium text-foreground mb-4">
                  Additional Commission Breakdown
                </h3>
                <FormField
                  control={form.control}
                  name="additionalCommissionBreakdown"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Commission Breakdown Info</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter agent, TC, splits, etc. information..."
                          className="min-h-[100px]"
                          {...field} 
                          value={field.value || ""} 
                          data-testid="textarea-commission-breakdown" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-1">SkySlope Integration</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-200">
                      All fields marked with <span className="text-red-500">*</span> are required for SkySlope listing transaction creation. 
                      This information will be automatically submitted to SkySlope when you complete the form.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}