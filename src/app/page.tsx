"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import FeatureCardSixteen from "@/components/sections/feature/FeatureCardSixteen";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TeamCardFive from "@/components/sections/team/TeamCardFive";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import { Sparkles, ArrowUpRight, Star, MessageSquare, Bot, Users, MapPin, Zap, CheckCircle2 } from "lucide-react";

export default function WebAgency2Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="metallic"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="LiftOS"
          navItems={[
            { name: "Problem", id: "problem" },
            { name: "How It Works", id: "how-it-works" },
            { name: "Services", id: "services" },
            { name: "Pricing", id: "pricing" },
          ]}
          button={{ text: "Book a Free Call", href: "#contact" }}
        />
        <HeroSplitDoubleCarousel
          title="Never Miss a 5-Star Review Again."
          description="LiftOS automates your customer follow up so every job you complete turns into a Google review — completely on autopilot."
          tag="AI Automation for NYC Service Businesses"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          buttons={[
            { text: "See If LiftOS Is Right For You", href: "#contact" },
            { text: "See how it works ↓", href: "#how-it-works" },
          ]}
          buttonAnimation="slide-up"
          carouselPosition="right"
          leftCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/surprised-man-receiving-discount-notifications-smartphone-while-leaning-railing-shopping-mall_662251-1516.jpg", imageAlt: "Satisfied customer leaving 5 star review" },
            { imageSrc: "http://img.b2bpic.net/free-photo/company-analyst-studying-business-activity-progress-achieving-strategic-goals_482257-91239.jpg", imageAlt: "Automation workflow dashboard" },
            { imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-background-new-house-portrait-first-time-buyer-house-owner-apartment-renter-flat-tenant-landlady-moving-day-buying-own-property-concept_493343-29871.jpg", imageAlt: "Service professional smiling at job site" },
          ]}
          rightCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/homepage-concept-with-search-bar_23-2150040189.jpg", imageAlt: "Google Maps ranking boost" },
            { imageSrc: "http://img.b2bpic.net/free-photo/indoor-shot-handsome-young-man-wearing-hat-white-shirt-smiling-happily-while-reading-sms-mobile-phone-messaging-his-girlfriend-online-using-free-wi-fi-lunch-cafe_273609-1708.jpg", imageAlt: "Happy business owner using LiftOS" },
          ]}
          carouselItemClassName="!aspect-[4/5]"
        />
        <section id="problem" data-section="problem">
            <FeatureCardSixteen
              title="You're Losing Customers You Already Earned."
              description="You do great work. But when a job is done you move on to the next one. No follow up. No review request. No ranking boost. Your competitors with 200 reviews aren't better than you — they just have a system. Now you can too."
              textboxLayout="default"
              useInvertedBackground={false}
              animationType="slide-up"
              negativeCard={{ items: ["No follow-up after job completion", "Manual, inconsistent review requests", "Missing out on Google search visibility", "Losing leads to competitors with more reviews"] }}
              positiveCard={{ items: ["Automated personalized text follow-ups", "100% consistent review requests", "Climb higher in Google Maps rankings", "Turn every customer into a 5-star review"] }}
            />
        </section>
        <section id="how-it-works" data-section="how-it-works">
            <FeatureBento
              title="Set It Up Once. Let It Run Forever."
              description="We take the burden of review management off your plate completely."
              textboxLayout="default"
              useInvertedBackground={false}
              animationType="slide-up"
              features={[
                {
                  title: "1. We Connect Your Business",                  description: "We plug LiftOS into your existing workflow. No tech knowledge needed. Takes less than 48 hours to go live.",                  bentoComponent: "reveal-icon",                  icon: Zap
                },
                {
                  title: "2. Every Job Triggers a Follow Up",                  description: "The second you complete a job your customer automatically gets a personalized text asking for a Google review.",                  bentoComponent: "reveal-icon",                  icon: MessageSquare
                },
                {
                  title: "3. Watch Your Reviews Grow",                  description: "New 5-star reviews come in every week without you lifting a finger. Your Google ranking climbs.",                  bentoComponent: "reveal-icon",                  icon: Star
                }
              ]}
            />
        </section>
        <section id="services" data-section="services">
            <FeatureCardTwentySix
              title="What LiftOS Does For Your Business"
              description="Everything you need to dominate your local market."
              textboxLayout="default"
              useInvertedBackground={false}
              features={[
                {
                  title: "Review Automation",                  description: "Automatically text every customer after a job. Double your reviews in 60 days or less.",                  buttonIcon: ArrowUpRight,
                },
                {
                  title: "AI Follow Up Bots",                  description: "Never let a lead go cold. Our AI follows up automatically until they book.",                  buttonIcon: ArrowUpRight,
                },
                {
                  title: "AI Receptionist",                  description: "Answer every call 24/7, qualify customers, and book appointments automatically.",                  buttonIcon: ArrowUpRight,
                },
                {
                  title: "Performance Reporting",                  description: "Weekly reports sent to you showing exactly how many reviews we've helped you secure.",                  buttonIcon: ArrowUpRight,
                }
              ]}
            />
        </section>
        <section id="pricing" data-section="pricing">
            <MetricCardOne
              title="Simple, Transparent Pricing"
              description="No contracts. No surprises. Just results."
              textboxLayout="default"
              useInvertedBackground={true}
              gridVariant="uniform-all-items-equal"
              animationType="slide-up"
              metrics={[
                { id: "price", value: "Available on Request", title: "Monthly Rate", description: "Recurring automation & support", icon: CheckCircle2 },
                { id: "setup", value: "Low", title: "Setup Fee", description: "One-time integration fee", icon: Zap },
                { id: "results", value: "100%", title: "Autopilot", description: "No work required from you", icon: Bot },
              ]}
            />
        </section>
        <FaqBase
          title="We've Heard Every Objection."
          description="Still on the fence? Here is why service businesses choose LiftOS."
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            { id: "1", title: "I'm not tech savvy.", content: "We handle the entire setup for you. You don't touch anything technical. Ever." },
            { id: "2", title: "I don't have time for this.", content: "That's exactly why you need it. Once it's set up it runs completely on autopilot." },
            { id: "3", title: "I already get reviews sometimes.", content: "Sometimes isn't a system. Our clients go from 1-2 reviews a month to 8-15 consistently." },
            { id: "4", title: "Is it worth it?", content: "If this brings you just 2 extra jobs a month from better Google visibility, you're making significantly more than the monthly service cost." },
          ]}
        />
        <ContactCTA
          tag="Get Started"
          title="See If LiftOS Is Right For You"
          description="Answer 4 quick questions and we'll show you exactly how many reviews you could be generating every month."
          background={{ variant: "rotated-rays-animated" }}
          buttons={[
            { text: "See My Results & Book a Call →", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
        <FooterBase
          logoText="LiftOS"
          copyrightText="© 2026 LiftOS. All rights reserved."
          columns={[
            { title: "Contact", items: [{ label: "craig@liftos.agency", href: "mailto:craig@liftos.agency" }, { label: "New York, NY", href: "#" }] },
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}