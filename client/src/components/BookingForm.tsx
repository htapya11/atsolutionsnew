import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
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

      if (response.ok && result.success) {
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
    <section className="dc-form-card" aria-labelledby="dc-form-heading">
      <h2 id="dc-form-heading">Book a free discovery call</h2>
      <p>Tell us a little about your team. We’ll follow up to find a time.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} aria-busy={isSubmitting}>
          <div className="dc-field-row">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your name</FormLabel>
                  <FormControl>
                    <Input placeholder="Full name" autoComplete="name" {...field} />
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
                  <FormLabel>Company</FormLabel>
                  <FormControl>
                    <Input placeholder="Your firm" autoComplete="organization" {...field} />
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
                <FormLabel>Work email</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" placeholder="you@yourfirm.com" {...field} />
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
                <FormLabel>What’s slowing down your close?</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Tell us about your process, the tools you use, and where the manual work adds up."
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting} className="dc-submit">
            {isSubmitting ? "Sending..." : "Request a discovery call"} <ArrowRight aria-hidden="true" />
          </Button>
          <p className="dc-form-note">Free discovery call. No commitment.<br />By contacting us, you agree to our <Link href="/privacy">Privacy Policy</Link>.</p>
        </form>
      </Form>
    </section>
  );
}
