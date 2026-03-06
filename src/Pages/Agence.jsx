import React, { useRef } from "react";
import "./Agence.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Agence() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  const images = [
    "https://media.istockphoto.com/id/1369199360/photo/portrait-of-a-handsome-young-businessman-working-in-office.jpg?s=612x612&w=is&k=20&c=AFaqGoWt6S0yimt3Og-yzIGfwPJwLXO-NZqVEstyzbY=",
    "https://media.istockphoto.com/id/1354842602/photo/portrait-of-a-young-businesswoman-working-on-a-laptop-in-an-office.jpg?s=612x612&w=is&k=20&c=9kBKwtbWjpmKijKZcaZpYUHWKdVVRm56bhQwTIisE1w=",
    "https://media.istockphoto.com/id/1483473258/photo/smiling-young-woman-professional-in-formal-wear-with-arms-crossed-and-looking-at-camera.jpg?s=612x612&w=is&k=20&c=EKiXRM4OgpQc97UTLoTyydI_FNR37VBDkX8UjLZaekU=",
    "https://media.istockphoto.com/id/1354898601/photo/shot-of-a-young-businessman-using-a-laptop-in-a-modern-office.jpg?s=612x612&w=is&k=20&c=0f_u2NNnPVc_lhIdf_zn8jrOGJ-Js1C3vimBv3i5wEE=",
    "https://media.istockphoto.com/id/840531052/photo/smiling-businessman-or-worker-standing-in-suit-near-office-building.jpg?s=612x612&w=is&k=20&c=-4oHyXDtfBcP1HHFwzgOo4UVAIDTOPeQBX2ChqBSjaE=",
    "https://media.istockphoto.com/id/2148269772/photo/confident-businessman-standing-with-arms-crossed-in-a-modern-urban-setting.jpg?s=612x612&w=is&k=20&c=TD3ai2zB1reoSS7ab1-1AIYisGnFff2S1pfCz-56pmU=",
    "https://media.istockphoto.com/id/2167831935/photo/confident-young-business-professional-standing-in-front-of-modern-office-building-with-arms.jpg?s=612x612&w=is&k=20&c=T-XaOkWRaa-RW2Zn06af6Pdr7P2Sw1-_9p8yDWTg0lA=",
    "https://media.istockphoto.com/id/2203578368/photo/confident-indian-business-man-standing-with-crossed-arms-smiling-in-a-corporate-office.jpg?s=612x612&w=is&k=20&c=rlUfJKzzH5L_pY0TAQWK1qFG_yLOmOZ5umlcmqfyHzY=",
    "https://media.istockphoto.com/id/1389854153/photo/cropped-portrait-of-a-handsome-young-businessman-standing-with-his-arms-folded-in-the-office.jpg?s=612x612&w=is&k=20&c=t5ezqnxNef1k3doe6R9g0L7tMadJsXPyrkwCCCy11GA=",
    "https://media.istockphoto.com/id/1194291815/photo/asian-indian-business-people-portrait-stock-photo.jpg?s=1024x1024&w=is&k=20&c=tsF8bK4n3Vaw1Y_tr1Ggu6WcAHBEIg43Xkp36hx9SdU="
  ];

  const totalImages = images.length - 1;

  useGSAP(() => {
    let currentIndex = 0;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=2000",
      scrub: true,
      pin: true,

      onUpdate: (self) => {
        const index = Math.floor(self.progress * totalImages);

        if (index !== currentIndex && imgRef.current) {
          currentIndex = index;

          gsap.to(imgRef.current, {
            opacity: 0,
            duration: 0.25,
            onComplete: () => {
              imgRef.current.src = images[index];

              gsap.to(imgRef.current, {
                opacity: 1,
                duration: 0.25
              });
            }
          });
        }
      }
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="text-white h-screen flex flex-col items-center justify-center px-6"
    >
      {/* Image Card */}
      <div className="agency-image">
        <img
          ref={imgRef}
          src={images[0]}
          alt="Agency team"
          className="agency-img"
        />
      </div>

      {/* Heading */}
      <h1 className="agency-title">
        NineZero <br /> Agency
      </h1>

      {/* Description */}
      <p className="agency-desc">
        Our curiosity feeds creativity. We build brands with personality,
        story and long-term influence instead of chasing short-term numbers.
      </p>
    </section>
  );
}