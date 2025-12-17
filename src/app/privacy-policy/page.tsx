"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function PrivacyPolicyPage() {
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
                Privacy Policy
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
              Company: Privacy Policy
            </h1>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                1. Information We Collect
              </h2>
              <p className="text-line-spacing-2 bottom-push-15">
                We collect information that you provide directly to us,
                including when you create an account, use our services,
                communicate with us, or participate in surveys or promotions.
                This may include:
              </p>
              <ul className="left-push-30">
                <li className="bottom-push-7">
                  Name, email address, and contact information
                </li>
                <li className="bottom-push-7">
                  Company information and job title
                </li>
                <li className="bottom-push-7">
                  Payment and billing information
                </li>
                <li className="bottom-push-7">
                  Communications with our support team
                </li>
                <li className="bottom-push-7">Usage data and analytics</li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                2. How We Use Your Information
              </h2>
              <p className="text-line-spacing-2 bottom-push-15">
                We use the information we collect to:
              </p>
              <ul className="left-push-30">
                <li className="bottom-push-7">
                  Provide, maintain, and improve our services
                </li>
                <li className="bottom-push-7">
                  Process transactions and send related information
                </li>
                <li className="bottom-push-7">
                  Send technical notices, updates, and support messages
                </li>
                <li className="bottom-push-7">
                  Respond to your comments and questions
                </li>
                <li className="bottom-push-7">
                  Analyze usage trends and preferences
                </li>
                <li className="bottom-push-7">
                  Protect against fraudulent or illegal activity
                </li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                3. Information Sharing and Disclosure
              </h2>
              <p className="text-line-spacing-2">
                We do not sell or rent your personal information to third
                parties. We may share your information only in the following
                circumstances:
              </p>
              <ul className="left-push-30 top-push-15">
                <li className="bottom-push-7">
                  With your consent or at your direction
                </li>
                <li className="bottom-push-7">
                  With service providers who perform services on our behalf
                </li>
                <li className="bottom-push-7">
                  To comply with legal obligations
                </li>
                <li className="bottom-push-7">
                  To protect our rights and the safety of our users
                </li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                4. Data Security
              </h2>
              <p className="text-line-spacing-2">
                We implement appropriate technical and organizational measures
                to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. However, no
                internet transmission is completely secure, and we cannot
                guarantee absolute security.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                5. Your Rights and Choices
              </h2>
              <p className="text-line-spacing-2 bottom-push-15">
                You have the right to:
              </p>
              <ul className="left-push-30">
                <li className="bottom-push-7">
                  Access and update your personal information
                </li>
                <li className="bottom-push-7">
                  Request deletion of your personal information
                </li>
                <li className="bottom-push-7">
                  Opt-out of marketing communications
                </li>
                <li className="bottom-push-7">
                  Disable cookies through your browser settings
                </li>
              </ul>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                6. International Data Transfers
              </h2>
              <p className="text-line-spacing-2">
                Your information may be transferred to and processed in
                countries other than your country of residence. We ensure
                appropriate safeguards are in place to protect your information
                in accordance with this Privacy Policy.
              </p>
            </div>

            <div className="bottom-push-40">
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                7. Changes to This Policy
              </h2>
              <p className="text-line-spacing-2">
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the "Last Updated" date.
              </p>
            </div>

            <div>
              <h2 className="xlarge nobold dmsanbold-font bottom-push-15">
                8. Contact Us
              </h2>
              <p className="text-line-spacing-2">
                If you have any questions about this Privacy Policy, please
                contact us at:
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
