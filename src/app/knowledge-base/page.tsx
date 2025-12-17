"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function KnowledgeBasePage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const panelId = hash.replace("#", "") + "-faQs";
      const panel = document.getElementById(panelId);
      if (panel) {
        panel.classList.remove("noshow");
      }
    }
  }, []);

  const togglePanel = (panelId: string) => {
    const panel = document.getElementById(panelId);
    if (panel) {
      panel.classList.toggle("noshow");
    }
  };

  return (
    <>
      <header>
        <div className="fx-position-rel cs-height-400 noscroll">
          <div className="fx-position-flow fscr saas-ct9 nc-height-100 motion-x noscroll">
            <div className="bkg-theme-cover-2 nc-height-100"></div>
          </div>
          <div className="fx-position-flow fscr zind-3 bkg-theme-cover nc-height-100 right-pull-20 bottom-pull-20 left-pull-20">
            <div className="header fx-width-95 margin-auto-ct">
              <Header />
              <div className="dkt-top-menus cs-height-20"></div>
              <div className="mbl-top-menus cs-height-50"></div>
              <div className="cs-width-50 cs-height-5 margin-auto-ct white-theme bottom-push-20"></div>
              <h1 className="xxxlarge nobold ubuntu-font white-font alignct">
                Frequently Asked Questions
              </h1>
              <h3 className="xlarge nobold default-text-font white-font text-line-spacing-1 alignct">
                Need Help?
              </h3>
            </div>
          </div>
        </div>
      </header>

      <section className="top-pull-10 fx-right-pull-50 fx-left-pull-50 bottom-pull-50">
        <div className="block-dkt-show cs-height-20"></div>

        <div className="fx-sided-box pads20">
          <ul>
            <li className="fx-width-50 fx-right-pull-50">
              {/* General FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="general-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("general-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">General</h1>
                </div>
                <div id="general-faQs" className="noshow top-pull-50 motion">
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. What is SAaS EDJE?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      SAaS EDJE is a business growth accelerator that helps
                      businesses leverage AI and automation to reduce costs,
                      increase revenue, and build future-ready capabilities.
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. Who can benefit from SAaS EDJE&apos;s services?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Our solutions are designed for SMBs looking to optimize
                      operations, tech startups needing go-to-market strategy,
                      and individuals pursuing tech careers or enterpreneurship.
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      3. What makes SAaS EDJE different?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We combine hands-on implementation with education and offer
                      flexible success-based pricing - we only succeed when you
                      do.
                    </h3>
                  </span>
                </div>
              </span>

              {/* Services FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="service-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("service-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Services</h1>
                </div>
                <div id="service-faQs" className="noshow top-pull-50 motion">
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      What services does SAaS EDJE offer?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We provide 7 core services:
                    </h3>
                    <p className="top-pull-5 nunito-regular text-line-spacing-1">
                      &bull; Customer Engagement Automation
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Sales + AI Optimization
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; AI Powered Business Dev. Workbook
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; BMDaaS
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Tech Sales Academy
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Techpreneurship Setup
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Next GEN
                    </p>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. What is Customer Engagement Automation?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      AI-Powered tools that handle customer interactions 24/7
                      across chat, email and voice - reducing response times by
                      80% while cutting support costs
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. What is Sales+AI Optimization?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Intelligent systems that automate lead capture, scoring and
                      nurturing to help close deals 30% faster with less manual
                      effort
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      3. What is AI-Powered Business Development Workbook?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Our AI-Powered Business Development Workbook is built,
                      customized to your business and designed to unlock new
                      streams of sales revenue and increase market share
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      4. What is BMDaaS?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Our Book Meetings as a Service handles prospecting and
                      schedules qualified demos for B2B tech companies
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      5. What is Tech Sales Academy & Job Consulting?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Our academy provides 30-day intensive training to launch
                      careers in SaaS/AI Sales (no tech background required),
                      plus recruitment services to connect companies with top
                      tech sales talent. Individuals gain in-demand skills, while
                      businesses access pre-vetted, job-ready candidates
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      6. What is Techpreneurship Setup?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We guide founders through building and launching SaaS/AI
                      businesses - from concept to MVP to scalling. This includes
                      technical setup, sales automation, and go-to-market
                      strategy, making it possible to start with minimal capital
                      and technical knowledge
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      7. What is Next GEN?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Our youth development initiative offering:
                      <br />
                      Kidspreneurship (6-14 yrs): Fun, gamified business/tech
                      basics
                      <br />
                      Teenpreneurship (16-19 yrs): Hands-on training in AI sales
                      and startup fundamentals
                      <br />
                      <br />
                      Both programs develop future-ready skills through mentorship
                      and real-world projects
                    </h3>
                  </span>
                </div>
              </span>

              {/* Technology FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="technology-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("technology-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Technology</h1>
                </div>
                <div id="technology-faQs" className="noshow top-pull-50 motion">
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. What is Horizontal SaaS?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Horizontal SaaS refers to software solutions that address
                      universal business needs across industries, such as CRM
                      systems, project management tools, and accounting software
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. What is Vertical SaaS?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Vertical SaaS refers to industry-specific software solutions
                      tailored to unique challenges and opportunities in sectors
                      like retail, healthcare, and manufacturing
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      3. What is AI Agents as a Service (AaaS)?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      AaaS involves deploying AI-powered agents to automate tasks,
                      analyze data, and provide actionable insights. These agents
                      can handle everything from customer support to predictive
                      analytics
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      4. What is the difference between Horizontal and Vertical
                      AaaS?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Horizontal AaaS: AI agents that handle universal tasks like
                      customer support, data entry, and email management across
                      all industries.
                      <br />
                      Vertical AaaS: AI agents trained to perform industry-specific
                      tasks, such as personalized product recommendations in retail
                      or patient diagnosis support in healthcare.
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      5. What AI tools and SaaS platforms do you use?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We use a variety of industry-leading software and AI tools
                    </h3>
                  </span>
                </div>
              </span>

              {/* Technical FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="technical-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("technical-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Technical</h1>
                </div>
                <div id="technical-faQs" className="noshow top-pull-50 motion">
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. Do I need technical expertise?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      No, we handle implementation and provide training to ensure
                      your team can use the tools effectively
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. Can your solutions integrate with my existing systems?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, we connect with most CRMS, ERPs and business tools via
                      API
                    </h3>
                  </span>
                </div>
              </span>

              {/* Training & Support FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="training-support-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("training-support-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Training & Support</h1>
                </div>
                <div
                  id="training-support-faQs"
                  className="noshow top-pull-50 motion"
                >
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. Do you provide training?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, all clients receive onboarding plus ongoing training
                      resources
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. What kind of support do you offer?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We provide 24/7 technical support plus regular strategy
                      reviews
                    </h3>
                  </span>
                </div>
              </span>

              {/* Client Success FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="client-success-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("client-success-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Client Success</h1>
                </div>
                <div
                  id="client-success-faQs"
                  className="noshow top-pull-50 motion"
                >
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. Can you share examples of client success stories?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Absolutely! Here are a few examples:
                    </h3>
                    <p className="top-pull-5 nunito-regular text-line-spacing-1">
                      &bull; Client A: Increased sales revenue by 30% in six
                      months using our Sales + AI Optimization service
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Client B: Reduced operational costs by 25% through
                      our Business Analysis Consulting
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Client C: Transitioned into a high-paying AI role
                      within six months with our Jobs/Career Consulting
                    </p>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. How do you measure success?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We measure success through key performance indicators (KPIs)
                      such as revenue growth, cost reduction, sales conversion
                      rates, and client satisfaction
                    </h3>
                  </span>
                </div>
              </span>
            </li>

            <li className="fx-width-50 fx-left-pull-50">
              {/* Getting Started FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="getting-started-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("getting-started-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Getting Started</h1>
                </div>
                <div
                  id="getting-started-faQs"
                  className="noshow top-pull-50 motion"
                >
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. How do we begin?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Start with a free consultation, then we will create a
                      customized plan
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. Do you offer free consultation?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, book a 30-minutes discovery call to discuss your needs
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      3. When will I see results?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Most clients see initial impact in 30 days, with full
                      transformation in 3-6 months
                    </h3>
                  </span>
                </div>
              </span>

              {/* Pricing & Payment FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="pricing-payment-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("pricing-payment-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Pricing & Payment</h1>
                </div>
                <div
                  id="pricing-payment-faQs"
                  className="noshow top-pull-50 motion"
                >
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. How much does your services cost?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Pricing starts from $299/month though service oriented
                      prices vary based on the scope of the project and the
                      services required. We offer customized solutions to fit your
                      budget and needs. Contact us for a detailed quote
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. Do you offer profit-sharing?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, we can take full or partial responsibility for managing
                      your sales organization with a pre-agreed profit sharing
                      model. This ensures our success is tied to your growth
                    </h3>
                  </span>
                </div>
              </span>

              {/* Processes FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="process-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("process-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Processes</h1>
                </div>
                <div id="process-faQs" className="noshow top-pull-50 motion">
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. How does SaaS EDJE&apos;s consulting work?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Our 4-phase process:
                    </h3>
                    <p className="top-pull-5 nunito-regular text-line-spacing-1">
                      &bull; Assess
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Strategize
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Implement
                    </p>
                    <p className="top-pull-2 nunito-regular text-line-spacing-1">
                      &bull; Optimize
                    </p>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. Is there ongoing support?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, we provide 3-6 months of included support, then
                      optional retainers
                    </h3>
                  </span>
                </div>
              </span>

              {/* Industry-Specific FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="industry-specific-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("industry-specific-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Industry-Specific</h1>
                </div>
                <div
                  id="industry-specific-faQs"
                  className="noshow top-pull-50 motion"
                >
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. Do you work with specific industries?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, we work with businesses across various industries,
                      including retail, healthcare, manufacturing, and more. Our
                      vertical SaaS and AaaS solutions are tailored to meet
                      industry-specific needs
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. Can you help with regulatory compliance in my industry?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      Yes, we ensure our solutions comply with industry
                      regulations and standards, such as HIPAA in healthcare or
                      GDPR for data privacy
                    </h3>
                  </span>
                </div>
              </span>

              {/* Future-Proofing FAQs */}
              <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion nomblclickbg bottom-push-20">
                <div
                  data-panel="future-proofing-faQs"
                  className="motion anchor"
                  onClick={() => togglePanel("future-proofing-faQs")}
                >
                  <p className="float-right top-pull-7">
                    <b className="fas fa-angle-down nobold"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Future-Proofing</h1>
                </div>
                <div
                  id="future-proofing-faQs"
                  className="noshow top-pull-50 motion"
                >
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      1. How do you help businesses prepare for the future?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We future-proof your business by implementing scalable AI
                      and SaaS solutions that adapt to changing market trends and
                      technological advancements
                    </h3>
                  </span>
                  <span className="block-element bottom-push-15">
                    <h2 className="large nobold dmsanbold-font">
                      2. What happens if AI technology evolves?
                    </h2>
                  </span>
                  <span className="block-element box-border-darker-thick-bottom bottom-pull-15 left-pull-20 bottom-push-30">
                    <h3 className="large nobold nunito-regular text-line-spacing-1">
                      We continuously update our tools and strategies to
                      incorporate the latest advancements, ensuring your business
                      stays ahead of the curve
                    </h3>
                  </span>
                </div>
              </span>
            </li>
            <li></li>
          </ul>
        </div>
      </section>

      <footer className="pads">
        <Footer />
      </footer>
    </>
  );
}
