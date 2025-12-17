"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function CustomerEngagementAutomationPage() {
  return (
    <>
      <header>
        <div className="fx-position-rel cs-height-400 noscroll">
          <div className="fx-position-flow fscr saas-service-1 nc-height-100 motion-x noscroll">
            <div className="bkg-theme-cover-2 nc-height-100"></div>
          </div>
          <div className="fx-position-flow fscr zind-3 bkg-theme-cover nc-height-100 right-pull-20 bottom-pull-20 left-pull-20">
            <div className="header fx-width-95 margin-auto-ct">
              <Header />
              <div className="dkt-top-menus cs-height-20"></div>
              <div className="mbl-top-menus cs-height-50"></div>
              <div className="cs-width-50 cs-height-5 margin-auto-ct white-theme bottom-push-20"></div>
              <h1 className="xxxlarge nobold ubuntu-font white-font alignct">
                Customer Engagement Automation
              </h1>
              <h3 className="xlarge nobold default-text-font white-font text-line-spacing-1 alignct">
                Automate All your business conversations to drive and close
                sales
              </h3>
            </div>
          </div>
        </div>
      </header>

      <section className="top-pull-10 fx-right-pull-50 fx-left-pull-50 bottom-pull-50">
        <div className="block-dkt-show cs-height-20"></div>

        <div className="fx-sided-box pads20">
          <ul>
            <li className="fx-width-50">
              <div className="cs-height-800 sea-green-theme white-font mini-rounded-button pads30 noscroll">
                <span className="float-right top-pull-5">
                  <b className="mbri-link"></b>
                </span>
                <h2 className="large nobold ubuntu-font">
                  About Customer Engagement Automation
                </h2>
                <p>&nbsp;</p>
                <div className="block-element cs-height-250 margin-auto-ct new-saas-service-1 bottom-push-50 noscroll"></div>

                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Stop losing leads and frustrating customers. Our Customer
                  Engagement Automation (CEA) service leverages cutting-edge
                  Voice AI, Text Conversational AI, CRM integration, and
                  intelligent Call Center systems. We help you automate and
                  humanize interactions across every touchpoint – from initial
                  contact to loyal customer. Reduce operational costs, increase
                  response times, and build lasting customer relationships,
                  effortlessly
                </h3>
              </div>
            </li>
            <li className="fx-width-50 top-pull-20 fx-left-pull-50 white-font">
              <h2 className="xlarge nobold ubuntu-font sea-green-font">
                KEY FEATURES / BENEFITS
              </h2>

              <div className="top-pull-15 white-font">
                <span className="float-left right-push-20 bottom-push-20">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Slash Labor Costs: Reduce reliance on manual responses and
                  repetitive tasks
                </h3>

                <p className="new-line-space top-pull-3"></p>

                <span className="float-left right-push-20 bottom-push-20">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Deliver Seamless Experiences: Sync customer data for
                  personalized, context-aware conversations
                </h3>

                <p className="new-line-space top-pull-3"></p>

                <span className="float-left right-push-20 bottom-push-20">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Scale Outreach Effortlessly: Engage more prospects and
                  customers without increasing headcount
                </h3>

                <p className="new-line-space top-pull-3"></p>

                <span className="float-left right-push-20 bottom-push-20">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Never Miss an Opportunity: Provide instant, 24/7 engagement,
                  even during weekends and peak hours
                </h3>

                <p className="new-line-space top-pull-10"></p>

                <span className="float-left right-push-20 bottom-push-20">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Boost Loyalty & Repeat Business: Consistent, helpful
                  interactions build stronger customer bonds
                </h3>

                <p className="new-line-space top-pull-10"></p>

                <p>&nbsp;</p>

                <div className="box-border-darker-thick-top top-push-50 top-pull-30 fx-right-pull-20 bottom-pull-20 fx-left-pull-20">
                  <h3 className="xlarge nobold ubuntu-font text-line-spacing-1 white-font alignct">
                    Ready to maximize every sales opportunity with seamless,
                    always-on customer engagement? Learn More & Get Started!
                  </h3>

                  <p className="top-pull-30 alignct">
                    <a
                      href="https://calendly.com/saasedje/smbs-profitability-calls"
                      className="block-element fx-width-50 margin-auto-ct forest-green-theme white-font ubuntu-font top-pull-15 bottom-pull-15 rounded-button"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Schedule a discovery call
                    </a>
                  </p>
                </div>
              </div>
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
