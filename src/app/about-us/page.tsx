"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function AboutUsPage() {
  return (
    <>
      <header>
        <div className="fx-position-rel cs-height-400 noscroll">
          <div className="fx-position-flow fscr saas-ct7 nc-height-100 motion-x noscroll">
            <div className="bkg-theme-cover-2 nc-height-100"></div>
          </div>
          <div className="fx-position-flow fscr zind-3 bkg-theme-cover nc-height-100 right-pull-20 bottom-pull-20 left-pull-20">
            <div className="header fx-width-95 margin-auto-ct">
              <Header />
              <div className="dkt-top-menus cs-height-20"></div>
              <div className="mbl-top-menus cs-height-50"></div>
              <div className="cs-width-50 cs-height-5 margin-auto-ct white-theme bottom-push-20"></div>
              <h1 className="xxxlarge nobold ubuntu-font white-font alignct">
                Why Choose SAaS EDJE
              </h1>
            </div>
          </div>
        </div>
      </header>

      <section className="top-pull-30 fx-right-pull-50 fx-left-pull-50">
        <div className="block-dkt-show cs-height-50"></div>

        <div className="fx-sided-box pads20">
          <ul>
            <li className="fx-width-50">
              <div className="mini-rounded-button noscroll">
                <video width="100%" autoPlay loop muted>
                  <source src="/theme/videos/saas.mp4" type="video/mp4" />
                </video>
              </div>
            </li>
            <li className="fx-width-50 fx-left-pull-50 white-font">
              <h2 className="xlarge nobold ubuntu-font">Our Story & Our Commitment</h2>
              <p className="top-pull-5"></p>

              <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                At SAaS EDJE, we started with a simple yet powerful belief: small & medium scale businesses (SMBs) deserve access to cutting-edge software and AI technology to thrive in today&apos;s competitive landscape.
                <br /><br />
                As former business owners/resourceful employees and AI experts, we have seen first hand how operational inefficiencies and outdated processes can hold businesses back. That&apos;s why we are here to empower SMBs with AI-driven solutions that reduce costs, boost sales, and drive profitability.
                <br /><br />
                Our Journey began with a passion for innovation and a commitment to helping business succeed. Today we are proud to be a trusted partner for SMBs growth and optimizing individual talents potentials in this software and AI era
              </h3>

              <p>&nbsp;</p>

              <div className="top-pull-15 white-font">
                <h2 className="xlarge nobold ubuntu-font">Core Values</h2>
                <p className="top-pull-5"></p>

                <span className="float-left right-push-20 bottom-push-15">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                  <div className="block-dkt-noshow cs-height-30"></div>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Profit with Purpose – We succeed only when our clients do.
                </h3>
                <p className="new-line-space top-pull-3"></p>

                <span className="float-left right-push-20 bottom-push-15">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                  <div className="block-dkt-noshow cs-height-30"></div>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Clarity Over Complexity – Break down tech barriers with actionable insights.
                </h3>
                <p className="new-line-space top-pull-3"></p>

                <span className="float-left right-push-20 bottom-push-15">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                  <div className="block-dkt-noshow cs-height-30"></div>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Ownership Mindset – Treat every client&apos;s business as our own.
                </h3>
                <p className="new-line-space top-pull-3"></p>

                <span className="float-left right-push-20 bottom-push-15">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                  <div className="block-dkt-noshow cs-height-30"></div>
                </span>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  Future-Ready – Equip teams and kids with skills for tomorrow&apos;s economy.
                </h3>
                <p className="new-line-space top-pull-10"></p>

                <p>&nbsp;</p>

                <h2 className="xlarge nobold ubuntu-font">Our Mission</h2>
                <p className="top-pull-5"></p>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  To empower businesses and future generations with AI-driven tools, education, and outsourced sales solutions that turn potential into profit.
                </h3>
                <p className="new-line-space top-pull-10"></p>

                <p>&nbsp;</p>

                <h2 className="xlarge nobold ubuntu-font">Our Vision</h2>
                <p className="top-pull-5"></p>
                <h3 className="xlarge nobold default-text-font text-line-spacing-1">
                  A world where every entrepreneur—from small business owners to teen &apos;SaaSpreneurs&apos;—has the technology and training to build sustainable, scalable success.
                </h3>
              </div>
            </li>
            <li className="nomargin"></li>
          </ul>
        </div>
      </section>

      <div className="fx-sided-box pads30">
        <p className="top-pull-5 alignct">
          <a
            target="_blank"
            href={config.CALENDRY_SAAS}
            className="block-element fx-width-30 margin-auto-ct forest-green-theme white-font ubuntu-font top-pull-15 bottom-pull-15 rounded-button"
            rel="noopener noreferrer"
          >
            Schedule a discovery call
          </a>
        </p>
      </div>

      <p>&nbsp;</p>

      <footer className="pads">
        <Footer />
      </footer>
    </>
  );
}
