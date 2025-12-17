"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import * as config from "@/config/constants";

interface FooterProps {
  chatTextColor?: string;
}

export default function Footer({ chatTextColor = "white-font" }: FooterProps) {
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    // Add any footer-specific initialization here
  }, []);

  return (
    <>
      <div className="margin-auto-ct box-border-darker-thick-top top-pull-50">
        <div className="footer white-font">
          <ul>
            <li className="fx-width-25 bottom-pull-15">
              <div className="cs-width-150 noscroll">
                <Image
                  src={`${config.PVT_IMG_PATH}${config.LOGO}`}
                  alt="SAaS EDJE Logo"
                  width={150}
                  height={150}
                  className="auto-wh motion"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </li>
            <li className="fx-width-25 bottom-pull-15">
              <h2 className="large nobold dmsanbold-font">Resources</h2>
              <p>&nbsp;</p>
              <p>
                <a
                  href="https://saasedje.blogspot.com"
                  className="overstate-font-one"
                >
                  Blog
                </a>
              </p>
              <p className="top-pull-10">
                <Link
                  href={config.SUPPORTCENTER_SAAS}
                  className="overstate-font-one"
                >
                  Knowledge Base
                </Link>
              </p>
              <p className="top-pull-10">
                <Link href={config.CONTACT_SAAS} className="overstate-font-one">
                  Get in touch
                </Link>
              </p>
            </li>
            <li className="fx-width-25 bottom-pull-15">
              <h2 className="large nobold dmsanbold-font">Legal</h2>
              <p>&nbsp;</p>
              <p>
                <Link
                  href={config.PRIVACYPOLICY_SAAS}
                  className="overstate-font-one"
                >
                  Privacy Policy
                </Link>
              </p>
              <p className="top-pull-10">
                <Link href={config.TERMS_SAAS} className="overstate-font-one">
                  Terms & Services
                </Link>
              </p>
            </li>
            <li className="fx-width-25 bottom-pull-15">
              <h2 className="large nobold dmsanbold-font">@Social Handles</h2>
              <p className="top-pull-15">
                <a
                  target="_blank"
                  href="https://www.linkedin.com/company/saas-edje/"
                  className="white-font noselect right-push-10"
                  rel="noopener noreferrer"
                  aria-label="Follow us on LinkedIn"
                >
                  <b className="fab fa-linkedin nobold ft-Lsize"></b>
                </a>
                <a
                  target="_blank"
                  href="https://www.youtube.com/@SAaSEDJE"
                  className="white-font noselect right-push-10"
                  rel="noopener noreferrer"
                  aria-label="Subscribe on YouTube"
                >
                  <b className="fab fa-youtube nobold ft-Lsize"></b>
                </a>
                <a
                  target="_blank"
                  href="https://www.facebook.com/share/1JhpiaTNdH/"
                  className="white-font noselect right-push-10"
                  rel="noopener noreferrer"
                  aria-label="Like us on Facebook"
                >
                  <b className="fab fa-facebook nobold ft-Lsize"></b>
                </a>
                <a
                  target="_blank"
                  href="https://www.instagram.com/saasedje?igsh=MWNocnFudGhsazVldQ=="
                  className="white-font noselect right-push-10"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                >
                  <b className="fab fa-instagram nobold ft-Lsize"></b>
                </a>
                <a
                  target="_blank"
                  href="https://www.x.com/SaasEdje"
                  className="white-font noselect"
                  rel="noopener noreferrer"
                  aria-label="Follow us on X (Twitter)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    fill="currentColor"
                    className="bi bi-twitter-x"
                    viewBox="0 0 16 16"
                  >
                    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
                  </svg>
                </a>
              </p>
            </li>
            <li></li>
          </ul>

          <p className="dark-grey-font top-pull-20 ft-ssize alignct">
            Copyright &copy; {config.COPYRIGHT_YEAR} {config.COPYRIGHT}
          </p>
        </div>
      </div>

      {/* Chat Box */}
      <div
        id="chat-box"
        className="fx-position-stick right-layout bottom-layout zind-3 cs-width-300 right-push-30 bottom-push-10 y-translate-hide xhover-shadow-faded motion"
      >
        <div
          id="wa"
          className="sided-box grey-1-theme pads20 mini-rounded-button motion"
          onMouseEnter={() => setShowWhatsApp(true)}
          onMouseLeave={() => setShowWhatsApp(false)}
        >
          <ul>
            <li className="nc-width-20">
              <div className="cs-width-40 cs-height-40 grey-theme rounded-element noscroll">
                <Image
                  src={`${config.PUB_IMG_PATH}gender.jpg`}
                  alt="Customer Support"
                  width={40}
                  height={40}
                  className="auto-wh motion"
                />
              </div>
            </li>
            <li className="nc-width-80 left-pull-10">
              <h4
                className={`large nobold dmsanbold-font ${
                  showWhatsApp ? "white-font" : "dark-black-font"
                } nomargin`}
              >
                Start Conversation
              </h4>
              <h4
                className={`xlarge nobold dmsan-font ${
                  showWhatsApp ? "white-font" : "dark-black-font"
                } text-line-spacing-1`}
              >
                Talk to us! We&apos;re here to help
              </h4>
            </li>
            <li></li>
          </ul>
          <div
            id="whatsapp-channel"
            className={`${
              showWhatsApp ? "show" : "noshow"
            } box-border-thick-top top-push-50 top-pull-10 motion`}
          >
            <p className="alignct">
              <a
                className="dmsanbold-font white-font"
                href="https://wa.me/16478041399"
                target="_blank"
                rel="noopener noreferrer"
              >
                <b className="fab fa-whatsapp forest-green-font nobold ft-Msize right-push-10"></b>{" "}
                CLICK TO CONNECT
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
