import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface ContactInfoSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
}

export function ContactInfoSection({ form, isOpen, onToggle, sectionNumber }: ContactInfoSectionProps) {
  return (
    <Card>
      <div className="p-4 border-b border-border">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-contact-info"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <h2 className="text-lg font-semibold text-foreground">Contact Information</h2>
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
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Lead Info */}
            <div className="md:col-span-2">
              <h3 className="text-md font-medium text-foreground mb-4">
                Lead Information <span className="text-destructive">*</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="leadFirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="First Name" {...field} data-testid="input-lead-first-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="leadLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Last Name" {...field} data-testid="input-lead-last-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="leadEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Email" {...field} data-testid="input-lead-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="mt-4">
                <FormField
                  control={form.control}
                  name="leadPhone"
                  render={({ field }) => (
                    <FormItem className="md:w-1/3">
                      <FormLabel>Phone Number <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Phone Number" {...field} data-testid="input-lead-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Seller Info for SkySlope */}
            <div className="md:col-span-2">
              <h3 className="text-md font-medium text-foreground mb-4">
                Seller Information (SkySlope) <span className="text-red-500">*</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="sellerFirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seller's First Name <span className="text-red-500">*</span></FormLabel>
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
                      <FormLabel>Seller's Last Name <span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} value={field.value || ""} data-testid="input-seller-last-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Agent Info */}
            <div>
              <h3 className="text-md font-medium text-foreground mb-4">Primary Agent</h3>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="listingAgentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Listing Agent Name (SkySlope) <span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Agent Full Name" {...field} value={field.value || ""} data-testid="input-listing-agent-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="primaryAgentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Agent</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value || ""} data-testid="select-primary-agent">
                          <SelectTrigger>
                            <SelectValue placeholder="Select Agent" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="agent1">Sarah Johnson</SelectItem>
                            <SelectItem value="agent2">Mike Davis</SelectItem>
                            <SelectItem value="agent3">Lisa Chen</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="agentAssistant"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Agent Assistant</FormLabel>
                      <FormControl>
                        <Input placeholder="Agent Assistant" {...field} value={field.value || ""} data-testid="input-agent-assistant" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Agent #2 */}
            <div>
              <h3 className="text-md font-medium text-foreground mb-4">Second Agent (Optional)</h3>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="secondAgentFirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="First Name" {...field} value={field.value || ""} data-testid="input-second-agent-first-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="secondAgentLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Last Name" {...field} value={field.value || ""} data-testid="input-second-agent-last-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="secondAgentSplitAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Split Amount (%)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="0.00" 
                          min="0" 
                          max="100" 
                          step="0.01" 
                          {...field} 
                          data-testid="input-second-agent-split"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* TC */}
            <div>
              <h3 className="text-md font-medium text-foreground mb-4">Transaction Coordinator</h3>
              <FormField
                control={form.control}
                name="transactionCoordinatorId"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select onValueChange={field.onChange} value={field.value || ""} data-testid="select-transaction-coordinator">
                        <SelectTrigger>
                          <SelectValue placeholder="Select TC" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tc1">Lisa Martinez</SelectItem>
                          <SelectItem value="tc2">David Wilson</SelectItem>
                          <SelectItem value="tc3">Emily Brown</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Additional Contact Info */}
            <div>
              <h3 className="text-md font-medium text-foreground mb-4">Additional Information</h3>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="goesBy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Goes by Name / Nickname</FormLabel>
                      <FormControl>
                        <Input placeholder="Nickname" {...field} value={field.value || ""} data-testid="input-goes-by" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="entityName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Entity Name (LLC or Trust)</FormLabel>
                      <FormControl>
                        <Input placeholder="Entity Name" {...field} value={field.value || ""} data-testid="input-entity-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Coach Information */}
            <div className="md:col-span-2">
              <h3 className="text-md font-medium text-foreground mb-4">
                Coach/Trainer Payment <span className="text-destructive">*</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="coachName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name of Coach or Trainer <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="Coach Name" {...field} data-testid="input-coach-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="coachPercentage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Coach Percentage (%)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="0.0" 
                          min="0" 
                          max="100" 
                          step="0.1" 
                          {...field} 
                          data-testid="input-coach-percentage"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
