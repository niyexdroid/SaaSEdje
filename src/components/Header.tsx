"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import * as config from "@/config/constants";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [deviceType, setDeviceType] = useState<"mobile" | "tablet" | "desktop">(
    "desktop"
  );

  useEffect(() => {
    setDeviceType(config.getDeviceType());

    const handleResize = () => {
      setDeviceType(config.getDeviceType());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const logoContainerClass = config.getLogoContainerClass(deviceType);

  return (
    <>
      <ul>
        <li className="th">
          <Link href="/" className="noselect">
            <div
              className={`${logoContainerClass} dark-deep-black-theme pads10 bottom-border-radius-7 noscroll`}
            >
              <Image
                src={`${config.PVT_IMG_PATH}${config.LOGO}`}
                alt="SAaS EDJE Logo"
                width={150}
                height={150}
                className="auto-wh motion"
              />
            </div>
          </Link>
        </li>
        <li className="th top-pull-10">
          <span className="top-pull-30">
            <Link
              href="/"
              className="button default-text-font-bold overstate-font-five noselect right-push-15 left-push-15"
            >
              Home
            </Link>
            <Link
              href={config.ABOUT_SAAS}
              className="button default-text-font-bold overstate-font-five noselect right-push-15 left-push-15"
            >
              About SAaS
            </Link>
            <a
              href="#"
              className="button default-text-font-bold overstate-font-five noselect right-push-15 left-push-15 drop-box"
            >
              Services <b className="fa-arrow-down nobold left-push-7"></b>
              <div className="drop-menus">
                <div className="cs-width-450 white-theme dark-black-font pads20 sml-rounded-button xhover-shadow-faded">
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href =
                        config.BUSINESS_DEV_CONSULTING_SAAS)
                    }
                  >
                    Customer Engagement Automation
                  </p>
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href = config.SALES_AI_OPTIMIZATION_SAAS)
                    }
                  >
                    Sales+AI Optimization
                  </p>
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href =
                        config.BUSINESS_ANALY_CONSULTING_SAAS)
                    }
                  >
                    AI-Powered Business Dev. Workbook
                  </p>
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href = config.SAAS_AI_AC_SAAS)
                    }
                  >
                    BMDaaS (Booking Meetings or Demos as a Service)
                  </p>
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href = config.SAAS_AI_SA_SAAS)
                    }
                  >
                    Tech Sales Academy and Job Consulting
                  </p>
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href = config.SAAS_AI_CC_SAAS)
                    }
                  >
                    Techpreneurship (SaaSpreneurship) Set Up Consulting
                  </p>
                  <p
                    className="anchor sml-rounded-button drop-patch motion"
                    onClick={() =>
                      (window.location.href = config.SAAS_AI_CONSULTATION_SAAS)
                    }
                  >
                    Next GEN - Empowering Future SaaS & AI Innovators
                  </p>
                </div>
              </div>
            </a>
            <Link
              href={config.HOWITWORKS_SAAS}
              className="button default-text-font-bold overstate-font-five noselect right-push-15 left-push-15"
            >
              How It Works
            </Link>
            <Link
              href={config.TEAM_SAAS}
              className="button default-text-font-bold overstate-font-five noselect right-push-15 left-push-15"
            >
              Team & Careers
            </Link>

            <b className="right-push-20 left-push-20">&nbsp;</b>

            <Link
              href={config.CONTACT_SAAS}
              className="default-text-font-bold nobackground-white-black-state rounded-button top-pull-15 right-pull-30 bottom-pull-15 left-pull-30 motion"
            >
              Get in touch
            </Link>
            <b className="left-push-20">&nbsp;</b>
            <a
              target="_blank"
              href="https://www.linkedin.com/company/saas-edje/"
              className="white-font noselect right-push-10"
              rel="noopener noreferrer"
              aria-label="Follow us on LinkedIn"
            >
              <b className="fab fa-linkedin nobold ft-Msize"></b>
            </a>
            <a
              target="_blank"
              href="https://www.youtube.com/@SAaSEDJE"
              className="white-font noselect right-push-10"
              rel="noopener noreferrer"
              aria-label="Subscribe on YouTube"
            >
              <b className="fab fa-youtube nobold ft-Msize"></b>
            </a>
            <a
              target="_blank"
              href="https://www.facebook.com/share/1JhpiaTNdH/"
              className="white-font noselect right-push-10"
              rel="noopener noreferrer"
              aria-label="Like us on Facebook"
            >
              <b className="fab fa-facebook nobold ft-Msize"></b>
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/saasedje?igsh=MWNocnFudGhsazVldQ=="
              className="white-font noselect"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
            >
              <b className="fab fa-instagram nobold ft-Msize"></b>
            </a>
          </span>
          <span className="top-pull-15 alignrt">
            <button
              id="showmenu"
              type="button"
              className="white-font noselect button-reset"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <b className="mbri-menu"></b>
            </button>
          </span>
        </li>
        <li className="th"></li>
      </ul>

      {/* Mobile Menu */}
      <div
        id="ismobile-menu"
        className={`fx-position-stick fscr zind-2 top-pull-10 right-pull-30 bottom-pull-15 left-pull-30 ${
          mobileMenuOpen ? "x-translate-show" : "x-translate-hide"
        } y-scroll motion`}
      >
        <p className="alignrt">
          <button
            id="hidemenu"
            type="button"
            className="link button-reset"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close mobile menu"
          >
            <b className="mbri-close"></b>
          </button>
        </p>
        <p>&nbsp;</p>

        <p className="bottom-pull-15">
          <Link href="/" className="link default-text-font-bold noselect">
            Home
          </Link>
        </p>
        <p className="bottom-pull-15">
          <Link
            href={config.ABOUT_SAAS}
            className="link default-text-font-bold noselect"
          >
            About SAaS
          </Link>
        </p>
        <p className="bottom-pull-5">
          <button
            type="button"
            className="link default-text-font-bold noselect button-reset button-fullwidth"
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
          >
            Services{" "}
            <b
              className={`fa-arrow-${
                mobileServicesOpen ? "up" : "down"
              } nobold left-push-7`}
            ></b>
          </button>
        </p>
        <div
          className={`${
            mobileServicesOpen ? "show" : "noshow"
          } motion left-push-20`}
        >
          <p
            className="anchor bottom-pull-7 motion text-line-spacing-1"
            onClick={() =>
              (window.location.href = config.BUSINESS_DEV_CONSULTING_SAAS)
            }
          >
            Customer Engagement Automation
          </p>
          <p
            className="anchor bottom-pull-7 motion text-line-spacing-1"
            onClick={() =>
              (window.location.href = config.SALES_AI_OPTIMIZATION_SAAS)
            }
          >
            Sales+AI Optimization
          </p>
          <p
            className="anchor bottom-pull-7 motion text-line-spacing-1"
            onClick={() =>
              (window.location.href = config.BUSINESS_ANALY_CONSULTING_SAAS)
            }
          >
            AI Powered Business Dev. Workbook
          </p>
          <p
            className="anchor bottom-pull-7 motion text-line-spacing-1"
            onClick={() => (window.location.href = config.SAAS_AI_AC_SAAS)}
          >
            BMDaaS (Booking Meetings or Demos as a Service)
          </p>
          <p
            className="anchor bottom-pull-7 motion text-line-spacing-1"
            onClick={() => (window.location.href = config.SAAS_AI_SA_SAAS)}
          >
            Tech Sales Academy and Job Consulting
          </p>
          <p
            className="anchor bottom-pull-15 motion text-line-spacing-1"
            onClick={() => (window.location.href = config.SAAS_AI_CC_SAAS)}
          >
            Techpreneurship (SaaSpreneurship) Set Up Consulting
          </p>
          <p
            className="anchor bottom-pull-7 motion text-line-spacing-1"
            onClick={() =>
              (window.location.href = config.SAAS_AI_CONSULTATION_SAAS)
            }
          >
            Next GEN – Empowering Future SaaS & AI Innovators
          </p>
        </div>

        <p className="bottom-pull-15">
          <Link
            href={config.HOWITWORKS_SAAS}
            className="link default-text-font-bold noselect"
          >
            How It Works
          </Link>
        </p>

        <p className="bottom-pull-15">
          <Link
            href={config.TEAM_SAAS}
            className="link default-text-font-bold noselect"
          >
            Team & Careers
          </Link>
        </p>
        <p>&nbsp;</p>

        <p className="bottom-pull-15">
          <Link
            href={config.CONTACT_SAAS}
            className="default-text-font-bold nobackground-white-black-state rounded-button top-pull-15 right-pull-30 bottom-pull-15 left-pull-30 motion"
          >
            Get in touch
          </Link>
        </p>

        <p className="top-pull-10 left-pull-10">
          @Social Handles &nbsp;
          <a
            target="_blank"
            href="https://www.linkedin.com/in/saas-edje-62b182352/"
            className="white-font noselect right-push-7"
            rel="noopener noreferrer"
            aria-label="Follow us on LinkedIn"
          >
            <b className="fab fa-linkedin nobold ft-Msize"></b>
          </a>
          <a
            target="_blank"
            href="https://www.youtube.com/@SAaSEDJE"
            className="white-font noselect right-push-7"
            rel="noopener noreferrer"
            aria-label="Subscribe on YouTube"
          >
            <b className="fab fa-youtube nobold ft-Msize"></b>
          </a>
          <a
            target="_blank"
            href="https://www.facebook.com/share/1JhpiaTNdH/"
            className="white-font noselect right-push-7"
            rel="noopener noreferrer"
            aria-label="Like us on Facebook"
          >
            <b className="fab fa-facebook nobold ft-Msize"></b>
          </a>
          <a
            target="_blank"
            href="https://www.instagram.com/saasedje?igsh=MWNocnFudGhsazVldQ=="
            className="white-font noselect right-push-7"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
          >
            <b className="fab fa-instagram nobold ft-Msize"></b>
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
              width="14"
              height="14"
              fill="currentColor"
              className="bi bi-twitter-x"
              viewBox="0 0 14 16"
            >
              <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
            </svg>
          </a>
        </p>

        <p>&nbsp;</p>
      </div>
    </>
  );
}
