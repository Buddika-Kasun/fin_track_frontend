import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'Freelance Designer',
      avatar: '/api/placeholder/40/40',
      quote: "FinTrack has been a game-changer for managing my freelance income. It's so simple to use, and the insights have helped me budget more effectively than ever before.",
    },
    {
      name: 'Michael Chen',
      title: 'Small Business Owner',
      avatar: '/api/placeholder/40/40',
      quote: "As a small business owner, keeping track of expenses is crucial. FinTrack automates so much of the process, saving me hours of work each month. Highly recommended!",
    },
    {
      name: 'Emily Rodriguez',
      title: 'Student',
      avatar: '/api/placeholder/40/40',
      quote: "I'm a student on a tight budget, and FinTrack helps me stay on top of my spending. The visual reports make it easy to see where my money is going. It's a lifesaver!",
    },
  ];

  return (
    <section className="mb-20 py-16 px-4 bg-[var(--header-footer)] transition-all duration-500">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What our users say</h2>
          <p className="text-md text-muted-foreground max-w-2xl mx-auto opacity-80">
            Join thousands of satisfied users who have transformed their financial lives with
            FinTrack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 border-0 bg-[var(--background)] shadow-lg opacity-80 hover:opacity-100 duration-400 transition-all">
              <CardContent className="pt-0">
                <div className="flex items-center mb-4">
                  <Avatar className="mr-3">
                    <AvatarImage src={`https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=faces`} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground italic">
                  &quot; {testimonial.quote} &quot;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;