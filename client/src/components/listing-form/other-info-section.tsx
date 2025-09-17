import { UseFormReturn } from "react-hook-form";
import { ChevronUp, ChevronDown } from "lucide-react";
import { InsertListingAgreement } from "@shared/schema";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

interface OtherInfoSectionProps {
  form: UseFormReturn<InsertListingAgreement>;
  isOpen: boolean;
  onToggle: () => void;
  sectionNumber: number;
}

export function OtherInfoSection({ form, isOpen, onToggle, sectionNumber }: OtherInfoSectionProps) {
  return (
    <Card>
      <div className="p-4 border-b border-border">
        <Button
          type="button"
          variant="ghost"
          className="w-full flex items-center justify-between p-0 h-auto text-left"
          onClick={onToggle}
          data-testid="button-toggle-other-info"
        >
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
              isOpen ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {sectionNumber}
            </div>
            <h2 className="text-lg font-semibold text-foreground">Other Information</h2>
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
          <CardContent className="p-6 space-y-6">
            
            {/* SkySlope Commission Breakdown */}
            <div>
              <FormField
                control={form.control}
                name="additionalCommissionBreakdown"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Commission Breakdown (SkySlope)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Enter agent, TC, splits, etc. information for SkySlope..."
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="transactionStage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transaction Stage</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} value={field.value || ""} data-testid="select-transaction-stage">
                        <SelectTrigger>
                          <SelectValue placeholder="Select Transaction Stage" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pre-list">State Pre-list</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="zillowLeadLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Zillow Lead Website Link</FormLabel>
                    <FormControl>
                      <Input type="url" placeholder="https://zillow.com/lead/..." {...field} value={field.value || ""} data-testid="input-zillow-lead-link" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="mlsInstructions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>MLS Showing Instructions</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={4} 
                      placeholder="Showing instructions..." 
                      className="resize-none" 
                      {...field} 
                      value={field.value || ""}
                      data-testid="textarea-mls-instructions"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="handoffNotes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Handoff Notes</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={4} 
                      placeholder="Handoff notes..." 
                      className="resize-none" 
                      {...field} 
                      value={field.value || ""}
                      data-testid="textarea-handoff-notes"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="zillowReviewLink"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Zillow Review Link</FormLabel>
                  <FormControl>
                    <Input type="url" placeholder="https://zillow.com/reviews/..." {...field} value={field.value || ""} data-testid="input-zillow-review-link" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
