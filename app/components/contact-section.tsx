import { Icon } from "./icons";
import { AnimateOnScroll } from "./animate-on-scroll";
import { GitHubContributions } from "./github-contributions";
import { contactInfo } from "../data/portfolio-data";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
      <AnimateOnScroll animation="fade-up">
        <h2 className="text-center text-5xl tracking-tight">Contact</h2>
      </AnimateOnScroll>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left — Contact Information */}
        <div>
          <AnimateOnScroll animation="fade-up" delay={100}>
            <h3 className="text-2xl font-normal tracking-tight">
              Contact Information
            </h3>
          </AnimateOnScroll>

          <div className="mt-6 flex flex-col gap-6">
            {contactInfo.map((item, i) => (
              <AnimateOnScroll
                key={item.label}
                animation="slide-right"
                delay={i * 100}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4 rounded-2xl border border-border bg-card-bg px-6 py-6 hover-lift cursor-pointer no-underline text-inherit"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Icon name={item.icon} size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-muted">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl border border-border bg-card-bg px-6 py-6 hover-lift">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Icon name={item.icon} size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-muted">{item.value}</p>
                    </div>
                  </div>
                )}
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Right — GitHub Contributions + Google Maps */}
        <div className="flex flex-col gap-6">
          <AnimateOnScroll animation="fade-up" delay={200}>
            <GitHubContributions />
          </AnimateOnScroll>

          {/* Map — Bangkok, Thailand */}
          <AnimateOnScroll animation="fade-up" delay={300}>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d180367.9168994235!2d100.47346892147957!3d13.75411580500528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d6032280d61f3:0x10100b25de24820!2z4LiB4Lij4Li44LiH4LmA4LiX4Lie4Lih4Lir4Liy4LiZ4LiE4Lij!5e0!3m2!1sth!2sth!4v1772011044278!5m2!1sth!2sth"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
