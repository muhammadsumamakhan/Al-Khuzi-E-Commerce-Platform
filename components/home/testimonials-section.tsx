import React from "react";
import { Star, Quote, CheckCircle } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      author: "Tariq Al-Hashmi",
      city: "Karachi",
      product: "Dehn Al Oudh Royale",
      quote:
        "The depth of this Cambodian wild oudh is unmatched. It has a honeyed, balsamic finish that smells like the sacred tranquility of the Haramayn. Easily lasts 48 hours without any harsh notes.",
      rating: 5,
    },
    {
      author: "Zubair Ahmed",
      city: "Lahore",
      product: "Omani Royal Embroidered Kufi",
      quote:
        "The embroidery is raised and crisp, exact to traditional Omani craft. Size 58cm fits wonderfully and does not pinch the forehead during sujood. Highly recommended for Jumuah and Eid.",
      rating: 5,
    },
    {
      author: "Dr. Bilal Mansoor",
      city: "Islamabad",
      product: "Mysore Sandalwood 99-Bead Tasbih",
      quote:
        "The natural aroma of aged sandalwood emanates every time I handle this tasbih during morning Adhkar. Beautiful silk tassel and weighty feel in the palm. MashaAllah.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            Customer Praise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Trusted by Devout Souls
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-2" />
          <p className="text-sm text-charcoal/70">
            Read what our patrons across Pakistan say about their experience with AL-KHUZI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-white border border-secondary shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-accent">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-accent/30" />
                </div>

                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-secondary flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-sm font-bold text-charcoal flex items-center gap-1.5">
                    {t.author}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-[11px] text-muted-foreground">{t.city}</p>
                </div>
                <span className="text-[10px] bg-secondary px-2 py-0.5 rounded text-primary font-semibold">
                  Verified Patron
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

