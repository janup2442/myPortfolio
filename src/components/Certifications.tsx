import { certificationsData } from "../portfolio.data";
import styles from "./Certifications.module.css";
import { useInView } from "react-intersection-observer";
import { Award, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export function CertificationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000 }),
  ]);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      if (prevBtnRef.current && nextBtnRef.current) {
        prevBtnRef.current.disabled = !emblaApi.canScrollPrev();
        nextBtnRef.current.disabled = !emblaApi.canScrollNext();
      }
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scroll = (direction: "prev" | "next") => {
    if (!emblaApi) return;
    if (direction === "prev") {
      emblaApi.scrollPrev();
    } else {
      emblaApi.scrollNext();
    }
  };

  return (
    <section id="certifications" className={styles.certifications} ref={ref}>
      <div className={styles.container}>
        <h2 className={inView ? styles.titleVisible : ""}>
          <Award size={32} />
          Certifications & Achievements
        </h2>

        <div className={styles.carouselWrapper}>
          <div className={styles.emblaViewport} ref={emblaRef}>
            <div className={styles.emblaContainer}>
              {certificationsData.map((cert) => (
                <div key={cert.id} className={styles.emblaSlide}>
                  <div className={styles.certCard}>
                    {cert.image && (
                      <div className={styles.imageWrapper}>
                        <img src={cert.image} alt={cert.title} />
                      </div>
                    )}

                    <div className={styles.content}>
                      <h3>{cert.title}</h3>
                      <p className={styles.issuer}>{cert.issuer}</p>
                      <p className={styles.date}>
                        Issued: {cert.issueDate}
                      </p>
                      <p className={styles.description}>{cert.description}</p>

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.credentialLink}
                        >
                          <ExternalLink size={16} />
                          View Credential
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            className={styles.prevBtn}
            ref={prevBtnRef}
            onClick={() => scroll("prev")}
            aria-label="Previous certification"
          >
            ←
          </button>
          <button
            className={styles.nextBtn}
            ref={nextBtnRef}
            onClick={() => scroll("next")}
            aria-label="Next certification"
          >
            →
          </button>
        </div>

        {/* Indicators */}
        <div className={styles.indicators}>
          {certificationsData.map((_, idx) => (
            <button
              key={idx}
              className={styles.indicator}
              onClick={() => emblaApi?.scrollToIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
