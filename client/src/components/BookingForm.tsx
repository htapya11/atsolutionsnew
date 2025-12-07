import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  company: z.string().min(2, { message: "Company name is required." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Please tell us a bit more about your needs." }),
});

export function BookingForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      message: "",
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      console.log("Submitting to Web3Forms...", values);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "37b74794-2641-4778-81d7-07e137208dd4",
          subject: `New Inquiry from ${values.name} (${values.company})`,
          ...values,
        }),
      });

      const result = await response.json();
      console.log("Web3Forms response:", result);

      if (result.success) {
        toast({
          title: "Request Sent",
          description: "We will review your inquiry and contact you shortly to schedule a consultation.",
        });
        form.reset();
      } else {
        console.error("Web3Forms error:", result);
        
        // Custom error handling for Replit TLD block
        if (result.message && (result.message.includes("TLD is blocked") || result.message.includes("domain"))) {
             toast({
              title: "Development Mode Restriction",
              description: "Web3Forms blocks Replit preview links to prevent spam. This form will work correctly once you connect your custom domain.",
              duration: 6000,
            });
            // Optional: simulate success for them to see the flow if they want
        } else {
            toast({
              title: "Submission Error",
              description: result.message || "Please check your connection and try again.",
              variant: "destructive",
            });
        }
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast({
        title: "Connection Error",
        description: "Failed to send message. Please check your internet connection.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-8 md:p-12 glass-card rounded-none relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-white/50 to-transparent"></div>
      
      <div className="mb-8">
        <h3 className="text-3xl font-serif text-white mb-2">Begin the Conversation</h3>
        <p className="text-white/50">Share your vision. We'll help you build the infrastructure.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/70">Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} className="bg-white/5 border-white/10 text-white focus:border-white/30 h-12 rounded-none" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/70">Company</FormLabel>
                  <FormControl>
                    <Input placeholder="Acme Corp" {...field} className="bg-white/5 border-white/10 text-white focus:border-white/30 h-12 rounded-none" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white/70">Email</FormLabel>
                <FormControl>
                  <Input placeholder="john@example.com" {...field} className="bg-white/5 border-white/10 text-white focus:border-white/30 h-12 rounded-none" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white/70">Project Details</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Tell us about your current challenges..." 
                    className="bg-white/5 border-white/10 text-white focus:border-white/30 min-h-[120px] rounded-none resize-none" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting} className="w-full bg-white text-black hover:bg-gray-200 h-12 rounded-none text-base font-medium transition-all mt-4">
            {isSubmitting ? "Sending..." : "Submit Inquiry"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
