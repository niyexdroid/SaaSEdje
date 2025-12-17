"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function ReviewsPage() {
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
                Client Success Stories
              </h1>
              <p className="large white-font alignct top-push-20">
                See What Our Clients Say About Working With Us
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="pads white-font">
        <div className="fx-sided-box top-pull-50 fx-right-pull-30 bottom-pull-50 fx-left-pull-30">
          {/* Testimonials */}
          <div className="fx-sided-box">
            <div className="fx-width-50 bottom-push-30">
              <div className="pads30 grey-1-theme rounded-button margin-10">
                <div className="bottom-push-20">
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                </div>
                <p className="large text-line-spacing-2 bottom-push-20">
                  "SAaS EDJE transformed our sales process with their AI-powered
                  optimization. We saw a 40% increase in qualified leads within
                  the first quarter."
                </p>
                <h4 className="dmsanbold-font">— Sarah Johnson</h4>
                <p className="blue-font">VP of Sales, TechFlow SaaS</p>
              </div>
            </div>

            <div className="fx-width-50 bottom-push-30">
              <div className="pads30 grey-1-theme rounded-button margin-10">
                <div className="bottom-push-20">
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                </div>
                <p className="large text-line-spacing-2 bottom-push-20">
                  "The customer engagement automation saved us countless hours
                  and improved our response times dramatically. Highly
                  recommend!"
                </p>
                <h4 className="dmsanbold-font">— Michael Chen</h4>
                <p className="green-font">CEO, CloudOps Solutions</p>
              </div>
            </div>

            <div className="fx-width-50 bottom-push-30">
              <div className="pads30 grey-1-theme rounded-button margin-10">
                <div className="bottom-push-20">
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                </div>
                <p className="large text-line-spacing-2 bottom-push-20">
                  "Working with the SAaS EDJE team has been invaluable. Their
                  expertise helped us scale from 10 to 50 customers in just 6
                  months."
                </p>
                <h4 className="dmsanbold-font">— Emily Rodriguez</h4>
                <p className="orange-font">Founder, DataInsights AI</p>
              </div>
            </div>

            <div className="fx-width-50 bottom-push-30">
              <div className="pads30 grey-1-theme rounded-button margin-10">
                <div className="bottom-push-20">
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                  <b className="fas fa-star gold-font"></b>
                </div>
                <p className="large text-line-spacing-2 bottom-push-20">
                  "The Tech Sales Academy program prepared me for my dream job.
                  The training was comprehensive and the career coaching was
                  spot-on."
                </p>
                <h4 className="dmsanbold-font">— David Okafor</h4>
                <p className="purple-font">
                  Sales Executive, Enterprise SaaS Co
                </p>
              </div>
            </div>
          </div>

          <div className="fx-width-70 margin-auto-ct alignct top-push-50">
            <h2 className="xlarge nobold dmsanbold-font bottom-push-20">
              Ready to Transform Your Business?
            </h2>
            <p className="large bottom-push-30">
              Join our growing list of satisfied clients
            </p>
            <Link
              href={config.CONTACT_SAAS}
              className="default-text-font-bold blue-theme white-font rounded-button top-pull-20 right-pull-40 bottom-pull-20 left-pull-40 motion inline-block"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      <footer className="pads">
        <Footer />
      </footer>
    </>
  );
}
