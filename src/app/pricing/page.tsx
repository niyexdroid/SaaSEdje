"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function PricingPage() {
  return (
    <>
      <header>
        <div className="fx-position-rel cs-height-400 noscroll">
          <div className="fx-position-flow fscr zind-3 bkg-theme-cover nc-height-100 right-pull-20 bottom-pull-20 left-pull-20">
            <div className="header fx-width-95 margin-auto-ct">
              <Header />
              <div className="dkt-top-menus cs-height-20"></div>
              <div className="mbl-top-menus cs-height-50"></div>
              <div className="cs-width-50 cs-height-5 margin-auto-ct white-theme bottom-push-20"></div>
              <h1 className="xxxlarge nobold ubuntu-font white-font alignct">
                Flexible Pricing Plans
              </h1>
              <p className="large white-font alignct top-push-20">
                Choose the Plan That Fits Your Business Needs
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="pads white-font">
        <div className="fx-sided-box top-pull-50 fx-right-pull-30 bottom-pull-50 fx-left-pull-30">
          {/* Pricing Cards */}
          <div className="fx-sided-box">
            {/* Starter Plan */}
            <div className="fx-width-33 bottom-push-30">
              <div className="pads30 grey-1-theme rounded-button margin-10 motion hover-shadow">
                <h3 className="xlarge nobold dmsanbold-font alignct bottom-push-10">
                  Starter
                </h3>
                <p className="alignct bottom-push-20">
                  Perfect for small businesses getting started
                </p>
                <div className="alignct bottom-push-30">
                  <h2 className="xxxlarge nobold dmsanbold-font inline-block">
                    Custom
                  </h2>
                </div>
                <ul className="left-push-20 bottom-push-30">
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Basic Customer Engagement Tools
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Email Support
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Monthly Performance Reports
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Access to Knowledge Base
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Up to 1,000 contacts
                  </li>
                </ul>
                <div className="alignct">
                  <Link
                    href={config.CONTACT_SAAS}
                    className="default-text-font-bold nobackground-white-black-state rounded-button top-pull-15 right-pull-30 bottom-pull-15 left-pull-30 motion"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>

            {/* Growth Plan */}
            <div className="fx-width-33 bottom-push-30">
              <div className="pads30 blue-theme white-font rounded-button margin-10 motion hover-shadow">
                <div className="green-theme white-font pads10 rounded-button alignct bottom-push-10">
                  <small>MOST POPULAR</small>
                </div>
                <h3 className="xlarge nobold dmsanbold-font alignct bottom-push-10">
                  Growth
                </h3>
                <p className="alignct bottom-push-20">
                  Best for growing SaaS companies
                </p>
                <div className="alignct bottom-push-30">
                  <h2 className="xxxlarge nobold dmsanbold-font inline-block">
                    Custom
                  </h2>
                </div>
                <ul className="left-push-20 bottom-push-30">
                  <li className="bottom-push-10">
                    <b className="fas fa-check right-push-10"></b>
                    Everything in Starter
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check right-push-10"></b>
                    AI-Powered Sales Optimization
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check right-push-10"></b>
                    Priority Support
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check right-push-10"></b>
                    Weekly Strategy Calls
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check right-push-10"></b>
                    Up to 10,000 contacts
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check right-push-10"></b>
                    Custom Integrations
                  </li>
                </ul>
                <div className="alignct">
                  <Link
                    href={config.CONTACT_SAAS}
                    className="default-text-font-bold white-theme dark-black-font rounded-button top-pull-15 right-pull-30 bottom-pull-15 left-pull-30 motion"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="fx-width-33 bottom-push-30">
              <div className="pads30 grey-1-theme rounded-button margin-10 motion hover-shadow">
                <h3 className="xlarge nobold dmsanbold-font alignct bottom-push-10">
                  Enterprise
                </h3>
                <p className="alignct bottom-push-20">
                  For large organizations with custom needs
                </p>
                <div className="alignct bottom-push-30">
                  <h2 className="xxxlarge nobold dmsanbold-font inline-block">
                    Custom
                  </h2>
                </div>
                <ul className="left-push-20 bottom-push-30">
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Everything in Growth
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Dedicated Account Manager
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    24/7 Priority Support
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Custom SLA
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    Unlimited contacts
                  </li>
                  <li className="bottom-push-10">
                    <b className="fas fa-check green-font right-push-10"></b>
                    White-label options
                  </li>
                </ul>
                <div className="alignct">
                  <Link
                    href={config.CONTACT_SAAS}
                    className="default-text-font-bold nobackground-white-black-state rounded-button top-pull-15 right-pull-30 bottom-pull-15 left-pull-30 motion"
                  >
                    Contact Sales
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="fx-width-70 margin-auto-ct alignct top-push-50">
            <h2 className="xlarge nobold dmsanbold-font bottom-push-20">
              All Plans Include
            </h2>
            <div className="fx-sided-box">
              <div className="fx-width-50 bottom-push-15">
                <p>
                  <b className="fas fa-check blue-font right-push-10"></b>
                  Regular software updates
                </p>
              </div>
              <div className="fx-width-50 bottom-push-15">
                <p>
                  <b className="fas fa-check blue-font right-push-10"></b>Data
                  security and compliance
                </p>
              </div>
              <div className="fx-width-50 bottom-push-15">
                <p>
                  <b className="fas fa-check blue-font right-push-10"></b>
                  Training and onboarding
                </p>
              </div>
              <div className="fx-width-50 bottom-push-15">
                <p>
                  <b className="fas fa-check blue-font right-push-10"></b>
                  Flexible payment terms
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pads grey-1-theme white-font">
        <div className="fx-sided-box top-pull-50 bottom-pull-50">
          <div className="fx-width-60 margin-auto-ct alignct">
            <h2 className="xlarge nobold dmsanbold-font bottom-push-20">
              Not Sure Which Plan is Right?
            </h2>
            <p className="large bottom-push-30">
              Schedule a call with our team to discuss your specific needs
            </p>
            <a
              href={config.CALENDRY_SAAS}
              target="_blank"
              rel="noopener noreferrer"
              className="default-text-font-bold blue-theme white-font rounded-button top-pull-20 right-pull-40 bottom-pull-20 left-pull-40 motion inline-block"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>

      <footer className="pads">
        <Footer />
      </footer>
    </>
  );
}
