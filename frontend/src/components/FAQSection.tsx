import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "How long does a pest control treatment take?",
      answer: "Most residential pest control treatments take 30-60 minutes depending on property size. Commercial properties may take 1-2 hours. Our technicians work efficiently while ensuring thorough coverage."
    },
    {
      question: "Are the chemicals safe for kids and pets?",
      answer: "Absolutely! We use 100% eco-friendly, non-toxic chemicals that are completely safe for children, pets, and pregnant women. All our products are certified by regulatory authorities and have no harmful side effects."
    },
    {
      question: "Do I need to leave during the service?",
      answer: "For most services, you can stay at home. However, for intensive pest control treatments, we recommend vacating for 2-3 hours to allow proper ventilation. Our team will guide you based on the specific treatment."
    },
    {
      question: "What's your guarantee policy?",
      answer: "We offer a 30-day service guarantee. If pests return within 30 days of treatment, we'll re-service your property at no additional cost. For waterproofing, we provide a 5-year warranty on workmanship."
    },
    {
      question: "How soon can you provide service?",
      answer: "We offer same-day service for emergency cases and can typically schedule appointments within 24-48 hours. During peak seasons, we recommend booking 2-3 days in advance for preferred time slots."
    },
    {
      question: "Do you provide services on weekends?",
      answer: "Yes! We operate 7 days a week, including Sundays and public holidays. Weekend and evening slots are available at no extra charge. Book online or call us to check availability."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major payment methods including cash, UPI, credit/debit cards, net banking, and digital wallets. For online bookings, you can pay securely through Razorpay. COD is also available."
    },
    {
      question: "How do I prepare my home for pest control?",
      answer: "Remove or cover food items, clear clutter from treatment areas, and ensure easy access to all rooms. For specific services, our team will provide detailed preparation instructions when confirming your appointment."
    },
    {
      question: "Can I get a quote before booking?",
      answer: "Yes! You can get an instant quote by selecting your service online. For complex requirements, we offer free home inspections where our experts assess the situation and provide a detailed quotation."
    },
    {
      question: "Do you offer annual maintenance contracts?",
      answer: "Yes, we offer AMC packages with quarterly/bi-annual visits at discounted rates. AMC customers get priority scheduling, special discounts, and free emergency call-outs. Contact us for customized AMC plans."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers! Find everything you need to know about our services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-gray-200 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <AccordionTrigger className="text-left hover:text-secondary transition-colors">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-8 p-6 bg-secondary/5 rounded-xl text-center">
            <p className="font-semibold mb-2">Still have questions?</p>
            <p className="text-muted-foreground mb-4">Our support team is here to help you 24/7</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:8003032800" className="text-secondary font-semibold hover:underline">
                📞 Call: 800-3032-800
              </a>
              <span className="text-muted-foreground">|</span>
              <a href="https://wa.me/918003032800" className="text-secondary font-semibold hover:underline" target="_blank" rel="noopener noreferrer">
                💬 WhatsApp Us
              </a>
              <span className="text-muted-foreground">|</span>
              <a href="/contact" className="text-secondary font-semibold hover:underline">
                ✉️ Email Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

