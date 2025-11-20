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

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  company: z.string().min(2, { message: "Company name is required." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  service: z.string({ required_error: "Please select a service." }),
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

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Request Sent",
      description: "We will review your inquiry and contact you shortly to schedule a consultation.",
    });
    form.reset();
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
            name="service"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white/70">Area of Interest</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white focus:border-white/30 h-12 rounded-none">
                      <SelectValue placeholder="Select a service focus" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-[#0a0a0a] border-white/10 text-white">
                    <SelectItem value="automation">Workflow Architecture</SelectItem>
                    <SelectItem value="growth">Growth Engines</SelectItem>
                    <SelectItem value="intelligence">Strategic Intelligence</SelectItem>
                    <SelectItem value="other">Other / Custom</SelectItem>
                  </SelectContent>
                </Select>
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

          <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200 h-12 rounded-none text-base font-medium transition-all mt-4">
            Submit Inquiry
          </Button>
        </form>
      </Form>
    </div>
  );
}
