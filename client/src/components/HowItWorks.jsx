export default function HowItWorks() {
  const steps = [
    { number: "1", title: "Browse or Search", desc: "Find books by category, author, or ISBN" },
    { number: "2", title: "Connect with Seller", desc: "Message the seller directly through platform" },
    { number: "3", title: "Arrange Meetup", desc: "Schedule a campus meetup for exchange" },
    { number: "4", title: "Complete Transaction", desc: "Exchange book and payment safely" },
  ];

  return (
    <section className="py-20 bg-[#F8F3ED]">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center text-[#2C1810] mb-2">
          How It Works
        </h2>
        <span className="block w-16 h-1 bg-gradient-to-r from-[#5A2B25] to-[#D4A76A] rounded mx-auto mt-3 mb-14"></span>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map(function(step, index) {
            return (
              <div key={step.number} className="text-center relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-[#D7CEC5]"></div>
                )}
                <div className="w-16 h-16 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {step.number}
                </div>
                <h3 className="font-semibold text-[#2C1810] mb-2">{step.title}</h3>
                <p className="text-[#7D6E63] text-sm">{step.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}