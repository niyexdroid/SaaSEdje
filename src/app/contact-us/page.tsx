"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactUsPage() {
  return (
    <>
      <header>
        <div className="fx-position-rel cs-height-400 noscroll">
          <div className="fx-position-flow fscr saas-ct1 nc-height-100 motion-x noscroll">
            <div className="bkg-theme-cover-2 nc-height-100"></div>
          </div>
          <div className="fx-position-flow fscr zind-3 bkg-theme-cover nc-height-100 right-pull-20 bottom-pull-20 left-pull-20">
            <div className="header fx-width-95 margin-auto-ct">
              <Header />
              <div className="dkt-top-menus cs-height-20"></div>
              <div className="mbl-top-menus cs-height-50"></div>
              <div className="cs-width-50 cs-height-5 margin-auto-ct white-theme bottom-push-20"></div>
              <h1 className="xxxlarge nobold ubuntu-font white-font alignct">
                Get in Touch
              </h1>
              <h3 className="xlarge nobold default-text-font white-font text-line-spacing-1 alignct">
                We are here to help
              </h3>
            </div>
          </div>
        </div>
      </header>

      <section className="top-pull-10 fx-right-pull-50 fx-left-pull-50 bottom-pull-50">
        <div className="block-dkt-show cs-height-20"></div>

        <div className="fx-sided-box fx-width-80 margin-auto-ct pads20">
          <ul>
            <li className="fx-width-50 fx-right-pull-20">
              <div className="cs-height-600 sea-green-theme white-font mini-rounded-button pads30 noscroll">
                <p className="cs-width-30 cs-height-5 margin-auto-ct box-border-thick-top bottom-push-30"></p>
                <h2 className="large nobold ubuntu-font alignct">
                  CANADA OFFICE
                </h2>
                <p>&nbsp;</p>
                <div className="bottom-push-20 noscroll">
                  <Image
                    src="/theme/images/general/contact-ca.jpg"
                    alt="Canada Office"
                    width={500}
                    height={300}
                    className="auto-wh motion"
                  />
                </div>
                <h1 className="large nobold dmsan-font text-line-spacing-1 alignct">
                  Inwood Manor, L4Y 2W9, Mississauga, ON Canada
                </h1>
                <p>&nbsp;</p>
                <h3 className="large nobold nunito-regular alignct">
                  For Direct Calls & WhatsApp Calls/DMs
                </h3>
                <p className="top-pull-5 ft-Msize alignct">
                  <b className="fab fa-whatsapp white-font nobold right-push-10"></b>
                  <a
                    className="white-font"
                    href="https://call.whatsapp.com/video/wYxg1Ki2s5OyL5BZ6MlHwa"
                    style={{ fontSize: "20px" }}
                  >
                    {" "}
                    +1 (647) 804-1399
                  </a>
                </p>
                <p className="dark-black-theme alignct top-pull-10 bottom-pull-10 sml-rounded-button">
                  <a
                    className="ft-ssize dmsanbold-font white-font"
                    href="https://call.whatsapp.com/video/wYxg1Ki2s5OyL5BZ6MlHwa"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start WhatsApp Video Call
                  </a>
                </p>
              </div>
            </li>
            <li className="fx-width-50 fx-left-pull-20">
              <div className="cs-height-600 dark-black-theme white-font mini-rounded-button pads30 noscroll">
                <p className="cs-width-30 cs-height-5 margin-auto-ct box-border-darker-thick-top bottom-push-30"></p>
                <h2 className="large nobold ubuntu-font alignct">
                  LAGOS OFFICE
                </h2>
                <p>&nbsp;</p>
                <div className="bottom-push-20 noscroll">
                  <Image
                    src="/theme/images/general/contact-ngn.jpg"
                    alt="Lagos Office"
                    width={500}
                    height={300}
                    className="auto-wh motion"
                  />
                </div>
                <h1 className="large nobold dmsan-font text-line-spacing-1 fx-right-pull-50 fx-left-pull-50 alignct">
                  Oregun Ikeja 105102, Lagos, Nigeria
                </h1>
                <p>&nbsp;</p>
                <h3 className="large nobold nunito-regular alignct">
                  For WhatsApp Calls/Messages only
                </h3>
                <p className="top-pull-5 ft-Msize alignct">
                  <b className="fab fa-whatsapp forest-green-font nobold right-push-10"></b>
                  <a
                    className="white-font"
                    href="https://call.whatsapp.com/video/rpRX41Da9sxVhuwQIr9cvB"
                    style={{ fontSize: "20px" }}
                  >
                    {" "}
                    +234 803 473 7985
                  </a>
                </p>
                <p className="sea-green-theme alignct top-pull-10 bottom-pull-10 sml-rounded-button">
                  <a
                    className="ft-ssize dmsanbold-font white-font"
                    href="https://call.whatsapp.com/video/rpRX41Da9sxVhuwQIr9cvB"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start WhatsApp Video Call
                  </a>
                </p>
              </div>
            </li>
            <li></li>
          </ul>
        </div>

        <p>&nbsp;</p>

        <div className="pads20">
          <h3 className="large nobold nunito-regular alignct white-font">
            Prefer emailing us for enquiry, clarification or support, send mail
            to
          </h3>
          <p className="top-pull-5 ft-Msize sea-green-font dmsan-font alignct">
            <b className="fas fa-envelope nobold nobold right-push-10"></b>{" "}
            <a href="mailto:saasedje@gmail.com" className="sea-green-font">
              saasedje@gmail.com
            </a>
          </p>
        </div>
      </section>

      <footer className="pads">
        <Footer chatTextColor="dark-black-font" />
      </footer>
    </>
  );
}
