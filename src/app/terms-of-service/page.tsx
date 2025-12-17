"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function TermsOfServicePage() {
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
                Terms of Service
              </h1>
              <p className="large white-font alignct top-push-20">
                Last Updated: December 2025
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="pads">
        <div className="fx-sided-box top-pull-50 fx-right-pull-30 bottom-pull-50 fx-left-pull-30">
          <div className="fx-width-70 margin-auto-ct white-theme dark-black-font pads30 sml-rounded-button">
            <h1
              className="xxxlarge nobold dmsanbold-font bottom-push-30"
              style={{ fontSize: "3rem" }}
            >
              Company: Terms of Services
            </h1>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                1. Acceptance of Terms
              </h2>
              <p className="text-line-spacing-2">
                By accessing or using SAaS EDJE's services, you agree to be
                bound by these Terms of Service and all applicable laws and
                regulations. If you do not agree with any of these terms, you
                are prohibited from using or accessing our services.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                2. Use License
              </h2>
              <p className="text-line-spacing-2 bottom-push-15">
                Subject to these Terms, we grant you a limited, non-exclusive,
                non-transferable license to:
              </p>
              <ul className="left-push-30">
                <li className="bottom-push-7">
                  Access and use our services for your internal business
                  purposes
                </li>
                <li className="bottom-push-7">
                  Download materials and documentation for personal use
                </li>
                <li className="bottom-push-7">
                  Use our platform in accordance with your subscription plan
                </li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                3. User Accounts
              </h2>
              <p className="text-line-spacing-2">
                You are responsible for maintaining the confidentiality of your
                account credentials and for all activities that occur under your
                account. You must immediately notify us of any unauthorized use
                of your account.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                4. Payment Terms
              </h2>
              <p className="text-line-spacing-2 bottom-push-15">
                Subscription fees are charged in advance on a recurring basis.
                You agree to:
              </p>
              <ul className="left-push-30">
                <li className="bottom-push-7">
                  Provide accurate and complete billing information
                </li>
                <li className="bottom-push-7">Pay all fees by the due date</li>
                <li className="bottom-push-7">
                  Update payment information if it changes
                </li>
                <li className="bottom-push-7">
                  Notify us of any billing errors within 30 days
                </li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                5. Prohibited Activities
              </h2>
              <p className="text-line-spacing-2 bottom-push-15">
                You agree not to:
              </p>
              <ul className="left-push-30">
                <li className="bottom-push-7">
                  Violate any laws or regulations
                </li>
                <li className="bottom-push-7">
                  Interfere with or disrupt our services
                </li>
                <li className="bottom-push-7">
                  Attempt to gain unauthorized access to our systems
                </li>
                <li className="bottom-push-7">
                  Use our services to transmit malware or harmful code
                </li>
                <li className="bottom-push-7">
                  Resell or redistribute our services without permission
                </li>
                <li className="bottom-push-7">
                  Reverse engineer or decompile our software
                </li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                6. Intellectual Property
              </h2>
              <p className="text-line-spacing-2">
                All content, features, and functionality of our services are
                owned by SAaS EDJE and are protected by international copyright,
                trademark, patent, trade secret, and other intellectual property
                laws.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                7. Limitation of Liability
              </h2>
              <p className="text-line-spacing-2">
                To the maximum extent permitted by law, SAaS EDJE shall not be
                liable for any indirect, incidental, special, consequential, or
                punitive damages resulting from your use of or inability to use
                our services.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                8. Termination
              </h2>
              <p className="text-line-spacing-2">
                We may terminate or suspend your access to our services
                immediately, without prior notice or liability, for any reason,
                including breach of these Terms. Upon termination, your right to
                use the services will cease immediately.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                9. Governing Law
              </h2>
              <p className="text-line-spacing-2">
                These Terms shall be governed by and construed in accordance
                with the laws of Canada and Nigeria, without regard to conflict
                of law provisions.
              </p>
            </div>

            <div>
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                10. Contact Information
              </h2>
              <p className="text-line-spacing-2">
                For questions about these Terms of Service, please contact us
                at:
              </p>
              <p className="top-push-15">
                Email:{" "}
                <a href="mailto:info@saasedje.com" className="blue-font">
                  info@saasedje.com
                </a>
                <br />
                Phone:{" "}
                <a href="tel:+16478041399" className="blue-font">
                  +1 (647) 804-1399
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="pads">
        <Footer />
      </footer>
    </>
  );
}
