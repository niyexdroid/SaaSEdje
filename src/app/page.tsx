"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import * as config from "@/config/constants";

export default function Home() {
  return (
    <>
      <header>
        <div className="fx-position-rel cs-height-600 noscroll">
          <div className="fx-position-flow fscr zind-4 saas-f1 nc-height-100 flip motion-x"></div>
          <div className="fx-position-flow fscr saas-f2 nc-height-100 flip motion-x"></div>
          <div className="fx-position-flow fscr saas-f3 nc-height-100 flip motion-x"></div>
          <div className="fx-position-flow fscr zind-3 bkg-theme-cover nc-height-100">
            <div className="right-pull-20 bottom-pull-20 left-pull-20">
              <div className="header fx-width-95 margin-auto-ct">
                <Header />
                <div className="dkt-top-menus cs-height-20"></div>
                <div className="mbl-top-menus cs-height-70"></div>
                <div className="fx-width-55 margin-auto-ct">
                  <div className="cs-width-50 cs-height-5 margin-auto-ct white-theme bottom-push-20"></div>
                  <h1 className="xxxlarge nobold ubuntu-font white-font">
                    Boost Sales & Reduce Business Cost with SAaS EDJE&apos;s
                    Software & AI Solutions
                  </h1>
                  <h3 className="large nobold default-text-font white-font text-line-spacing-1">
                    Leveraging Software & Agents as Service (SAaS) Edge for
                    Small & Midsize businesses (SMBs) so you can focus on what
                    matters growing your business
                  </h3>
                </div>
                <div className="dkt-top-menus cs-height-80"></div>
              </div>
            </div>
            <div className="dark-deep-black-theme pads30 noscroll">
              <div className="fx-width-80 margin-auto-ct noscroll">
                <div className="fx-sided-box noscroll">
                  <ul className="noscroll">
                    <li className="fx-width-50 alignct noscroll">
                      <Link
                        href={config.HOWITWORKS_SAAS}
                        className="sea-green-theme dmsanbold-font white-font top-pull-30 right-pull-30 bottom-pull-30 left-pull-30 rounded-button xxxlarge cta-howitworks"
                      >
                        See how it works
                      </Link>
                    </li>
                    <li className="fx-width-50 alignct noscroll">
                      <a
                        target="_blank"
                        href={config.CALENDRY_SAAS}
                        className="sea-green-theme dmsanbold-font white-font top-pull-30 right-pull-30 bottom-pull-30 left-pull-30 rounded-button cta-schedule"
                        rel="noopener noreferrer"
                      >
                        Schedule a discovery call{" "}
                        <b className="fa-phone nobold left-push-7"></b>
                      </a>
                    </li>
                    <li></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* About Us Section */}
      <section className="pads" style={{ background: "#404040" }}>
        <div
          id="saas-aboutus"
          className="fx-sided-box top-pull-10 fx-right-pull-30 bottom-pull-50 fx-left-pull-30"
        >
          <p>&nbsp;</p>
          <p>&nbsp;</p>
          <ul>
            <li className="fx-width-50 fx-right-pull-20 nomargin">
              <div className="block-element xfadein cs-margin-top-100 motion noscroll">
                <img
                  src="/theme/images/general/media-18.png"
                  className="auto-wh motion"
                  alt="About SAaS EDJE"
                />
              </div>
            </li>
            <li className="fx-width-50 top-pull-15 fx-left-pull-50 white-font nomargin">
              <div className="xfadein cs-margin-top-100 motion">
                <p>&nbsp;</p>
                <h1 className="xxlarge nobold ubuntu-font">
                  Our Story & Our Commitment
                </h1>
                <div className="top-pull-15 text-line-spacing-1">
                  At SAaS EDJE, we started with a simple yet powerful belief:
                  small & medium scale businesses (SMBs) deserve access to
                  cutting-edge software and AI technology to thrive in
                  today&apos;s competitive landscape.
                  <p className="top-pull-7"></p>
                  As former business owners/resourceful employees and AI
                  experts, we have seen first hand how operational
                  inefficiencies and outdated processes can hold businesses
                  back. That&apos;s why we are here to empower SMBs with
                  AI-driven solutions that reduce costs, boost sales, and drive
                  profitability.
                  <p className="top-pull-7"></p>
                  Our journey began with a passion for innovation and a
                  commitment to helping businesses succeed, and today,
                  we&apos;re proud to be a trusted partner for growth.
                </div>
                <p className="top-pull-50 text-line-spacing-1">
                  <Link
                    href={config.ABOUT_SAAS}
                    className="sea-green-font dmsanbold-font noselect"
                  >
                    Read More <b className="mbri-right left-push-10"></b>
                  </Link>
                </p>
              </div>
            </li>
            <li></li>
          </ul>
        </div>
      </section>

      {/* Challenges & Solutions Section */}
      <section className="box-border-darker-thick-top pads">
        <div className="block-dkt-show cs-height-50"></div>

        <div className="fx-sided-box fx-right-pull-30 fx-left-pull-30">
          <ul>
            <li className="fx-width-50 fx-right-pull-30">
              <div className="block-element mini-rounded-button top-pull-50 right-pull-30 bottom-pull-50 left-pull-30 sky-dark-deep-blue-theme dark-black-font">
                <h1 className="large nobold dmsanbold-font text-line-spacing-1 alignct">
                  Challenges most SMBs are facing
                </h1>
                <p>&nbsp;</p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element black-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font white-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  High operational cost eating into profits
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element black-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font white-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Slow and unpredictable sales growth
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element black-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font white-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Struggling to make sense of business data
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element black-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font white-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Outdated processes and lack of efficiency
                </h3>
                <p className="new-line-space"></p>

                <span className="block-element cs-height-60"></span>

                <p className="top-pull-30 alignct">
                  <Link
                    href={config.SUPPORTCENTER_SAAS}
                    className="block-element fx-width-80 margin-auto-ct dark-black-theme white-font top-pull-15 bottom-pull-15 sml-rounded-button"
                  >
                    See how we can help{" "}
                    <b className="mbri-arrow-next left-push-7"></b>
                  </Link>
                </p>
              </div>
            </li>
            <li className="fx-width-50 fx-left-pull-30">
              <div className="block-element mini-rounded-button top-pull-50 right-pull-30 bottom-pull-50 left-pull-30 dark-black-theme white-font">
                <h1 className="large nobold dmsanbold-font text-line-spacing-1 alignct">
                  Solutions provided by SAaS EDJE
                </h1>
                <p className="bottom-pull-10"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Reduce cost from software and AI driven automation
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Boost sales with targeted software and AI Insights
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Gain actionable insights from your business data
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Streamline processes and boost efficiency
                </h3>
                <p className="new-line-space"></p>

                <span className="float-left right-push-20 bottom-push-10">
                  <p className="cs-width-25 cs-height-25 rounded-element white-theme alignct top-pull-5">
                    <b className="mbri-success ubuntu-font dark-black-font"></b>
                  </p>
                </span>
                <h3 className="xlarge nobold nunito-regular text-line-spacing-1 top-pull-5">
                  Focus better on the core of your business and put the sales
                  burden on us
                </h3>
                <p className="new-line-space"></p>

                <p className="top-pull-30 alignct">
                  <Link
                    href={config.HOWITWORKS_SAAS}
                    className="block-element fx-width-80 margin-auto-ct sky-dark-deep-blue-theme dark-black-font top-pull-15 bottom-pull-15 sml-rounded-button"
                  >
                    See how it works{" "}
                    <b className="mbri-arrow-next left-push-7"></b>
                  </Link>
                </p>
              </div>
            </li>
            <li></li>
          </ul>
        </div>

        <div className="cs-height-70"></div>

        {/* Services Section */}
        <div
          className="fx-sided-box top-pull-30 fx-right-pull-30 bottom-pull-30 fx-left-pull-30 white-font"
          style={{ background: "#404040" }}
        >
          <ul>
            <li className="fx-width-50 top-pull-50 fx-right-pull-50">
              <h1 className="xlarge nobold dmsanbold-font text-line-spacing-1 alignlt">
                Leverage Cutting Edge Software & AI as Service (SAaS) Tailored
                for your Business
              </h1>
              <p>&nbsp;</p>
              <h2 className="large nobold default-text-font alignlt text-line-spacing-1">
                We offer expertise software and AI powered consulting services
                to help SMBs succeed
              </h2>
              <p>&nbsp;</p>
              <p>&nbsp;</p>
              <div className="xhover-shadow-faded">
                <img
                  src="/theme/images/general/saas-about-us-1.jpg"
                  className="auto-wh motion"
                  alt="SAaS Services"
                />
              </div>
            </li>
            <li className="fx-width-50">
              <div id="saas-service" className="pads20">
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      Customer Engagement Automation
                    </h2>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Automate All your business conversations to drive..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.BUSINESS_DEV_CONSULTING_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      Sales+AI Optimization
                    </h2>
                    <h3 className="large nobold ubuntu-font text-line-spacing-1 sea-green-font alignlt">
                      &nbsp;
                    </h3>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Supercharge Your Sales with AI-Powered..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.SALES_AI_OPTIMIZATION_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      AI-Powered Business Development Workbook
                    </h2>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Fuel Sales Growth with an AI-Driven Business Dev..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.BUSINESS_ANALY_CONSULTING_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      BMDaaS (Booking Meetings or Demos as a Service)
                    </h2>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Let Us Fill Your Calendar with Qualified Discovery..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.SAAS_AI_AC_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      Tech Sales Academy and Job Consulting
                    </h2>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Transform Your Career Potential and Business..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.SAAS_AI_SA_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      Techpreneurship Set Up Consulting
                    </h2>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Build Your Tech/SaaS Dream: From Idea to..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.SAAS_AI_CC_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element white-font pads20">
                    <h2 className="xlarge nobold ubuntu-font text-line-spacing-1 leaf-green-font alignlt">
                      Next GEN – Empowering Future SaaS & AI Innovators
                    </h2>
                    <h3 className="xlarge nobold top-pull-10 default-text-font text-line-spacing-1 alignlt">
                      Inspiring the Next Generation of Tech Pros &
                      Enterpreneurs..
                    </h3>
                    <p className="top-pull-15 bottom-pull-10 ft-ssize alignlt motion anchor">
                      <Link
                        href={config.SAAS_AI_CONSULTATION_SAAS}
                        style={{ color: "#4CAF50" }}
                      >
                        Learn More{" "}
                        <b className="mbri-arrow-next nobold left-push-7"></b>
                      </Link>
                    </p>
                  </div>
                </span>
                <span className="block-element new-line-space cs-height-10"></span>
              </div>
            </li>
            <li></li>
          </ul>
        </div>
      </section>

      {/* Work Rate Section */}
      <section className="box-border-darker-thick-top pads">
        <div
          id="saas-workrate"
          className="fx-sided-box top-pull-30 fx-right-pull-30 bottom-pull-30 fx-left-pull-30"
        >
          <ul>
            <li className="fx-width-50 top-pull-50 fx-right-pull-50">
              <h3 className="large nobold dmsan-font white-font alignlt">
                <b className="mbri-link right-push-10"></b> OUR WORK RATE
                (SYSTEM PROVEN)
              </h3>
              <h1 className="xlarge nobold dmsanbold-font white-font">
                Real impact adopting SAaS EDJE&apos;s software and AI technology
                for SMBs
              </h1>
              <p>&nbsp;</p>
              <p>&nbsp;</p>

              <div className="fx-width-70 noscroll">
                <img
                  src="/theme/images/general/saas-chart.png"
                  className="auto-wh"
                  alt="SAaS Chart"
                />
              </div>
            </li>
            <li className="fx-width-50 cs-height-600 pads30 white-font">
              <p>&nbsp;</p>
              <span className="block-element light-yellow-theme mini-rounded-button pads20 dark-black-font motion bottom-push-20">
                <h2 className="xlarge nobold dmsanbold-font">
                  Minimum 30% Revenue Increase Achieved
                </h2>
                <p className="default-text-font text-line-spacing-1">
                  Projected boost in overall revenue through enhanced efficiency
                  and customer acquisition
                </p>
              </span>
              <span className="block-element sky-deep-blue-theme mini-rounded-button pads20 dark-black-font motion bottom-push-20">
                <h2 className="xlarge nobold dmsanbold-font">
                  Minimum 50% Lead Response Time Improvement Achieved
                </h2>
                <p className="default-text-font text-line-spacing-1">
                  Dramatic reduction in time taken to respond to and process new
                  leads
                </p>
              </span>
              <span className="block-element red-theme mini-rounded-button pads20 white-font motion bottom-push-20">
                <h2 className="xlarge nobold dmsanbold-font">
                  Minimum 60% Boost in Customer Satisfaction Index Achieved
                </h2>
                <p className="default-text-font text-line-spacing-1">
                  Significant improvement in customer satisfaction scores due to
                  faster, more personalized service
                </p>
              </span>
              <span className="block-element new-line-space"></span>
            </li>
            <li></li>
          </ul>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pads white-font">
        <div
          id="saas-faqs"
          className="fx-sided-box top-pull-30 fx-right-pull-30 bottom-pull-30 fx-left-pull-30"
        >
          <div className="block-dkt-noshow cs-height-100"></div>

          <h1 className="xxlarge nobold ubuntu-font alignct">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="top-pull-20">&nbsp;</p>

          <ul>
            <li className="fx-width-50 fx-right-pull-50">
              <Link href={`${config.SUPPORTCENTER_SAAS}#general-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">General</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#service-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Services</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#technology-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Technology</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#technical-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Technical</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#training-support-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">
                    Training & Support
                  </h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#client-success-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Client Success</h1>
                </span>
              </Link>
            </li>
            <li className="fx-width-50 fx-left-pull-50">
              <Link href={`${config.SUPPORTCENTER_SAAS}#getting-started-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Getting Started</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#pricing-payment-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Pricing & Payment</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#process-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Processes</h1>
                </span>
              </Link>
              <Link
                href={`${config.SUPPORTCENTER_SAAS}#industry-specific-faQs`}
              >
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Industry-Specific</h1>
                </span>
              </Link>
              <Link href={`${config.SUPPORTCENTER_SAAS}#future-proofing-faQs`}>
                <span className="block-element box-border-thick-green mini-rounded-button pads20 white-font motion anchor nomblclickbg bottom-push-20">
                  <p className="float-right top-pull-7">
                    <b className="mbri-right"></b>
                  </p>
                  <h1 className="large nobold dmsan-font">Future-Proofing</h1>
                </span>
              </Link>
            </li>
            <li></li>
          </ul>
        </div>
      </section>

      {/* Experts Behind SAaS EDJE Section */}
      <section
        id="team"
        className="top-pull-50 fx-right-pull-50 bottom-pull-50 fx-left-pull-50"
      >
        <div className="fx-sided-box">
          <ul>
            <li className="fx-width-50 fx-right-pull-50 white-font">
              <h1 className="xxlarge nobold ubuntu-font text-line-spacing-1 alignlt">
                Experts Behind SAaS EDJE
              </h1>
              <h3 className="large nobold dmsan-font alignlt">
                <b className="mbri-link right-push-7"></b>OUR FOUNDING TEAM
              </h3>
              <p>&nbsp;</p>
              <p>&nbsp;</p>
              <img
                src="/theme/images/general/media-30.png"
                className="auto-wh motion"
                alt="Our Team"
              />
            </li>
            <li className="fx-width-50">
              <div
                id="saas-testimonial"
                className="fx-position-rel white-font mini-rounded-button nomblclickbg"
              >
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element cs-height-400 black-theme dark-black-font xhover-shadow-faded pads30 sml-rounded-button motion">
                    <h3 className="xlarge nobold default-text-font-bold sea-green-font">
                      Abayomi Abass
                    </h3>
                    <h4 className="large nobold default-text-font white-font">
                      Co Founder/Chief Executive Officer
                    </h4>
                    <p>&nbsp;</p>
                    <p className="default-text-font text-line-spacing-1 white-font">
                      With almost two(2) decades of experience in sales,
                      marketing, business development, business consulting and
                      business systems analysis, Abayomi co-founded SAaS EDJE to
                      bridge the gap between technology and SMBs success. Also,
                      to refine talents potentials and overhaul skillset for
                      careers and business opportunities in the SaaS and AaaS
                      space
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element cs-height-400 black-theme dark-black-font xhover-shadow-faded pads30 sml-rounded-button motion">
                    <h3 className="xlarge nobold default-text-font-bold sea-green-font">
                      Tunde Hassan
                    </h3>
                    <h4 className="large nobold default-text-font white-font">
                      Co- Founder / Chief Revenue Officer
                    </h4>
                    <p>&nbsp;</p>
                    <p className="default-text-font text-line-spacing-1 white-font">
                      Seasoned Software Engineer who is also our Lead software
                      and AI Consultant. Babatunde specializes in Stack
                      development, AaaS and SaaS integration, helping businesses
                      unlock new levels of efficiency and profitability
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element cs-height-400 black-theme dark-black-font xhover-shadow-faded pads30 sml-rounded-button motion">
                    <h3 className="xlarge nobold default-text-font-bold sea-green-font">
                      Dr. Nazmul
                    </h3>
                    <h4 className="large nobold default-text-font white-font">
                      Chief Strategy Officer/Head, R&D
                    </h4>
                    <p>&nbsp;</p>
                    <p className="default-text-font text-line-spacing-1 white-font">
                      Change Advocate with a background in Chemistry, business
                      analysis and strategy, Nazmul ensures our solutions are
                      tailored to each client&apos;s unique needs, delivering
                      measurable results
                    </p>
                  </div>
                </span>
                <span className="fx-float-left fx-width-50 pads7 motion">
                  <div className="block-element cs-height-400 black-theme dark-black-font xhover-shadow-faded pads30 sml-rounded-button motion">
                    <h3 className="xlarge nobold default-text-font-bold sea-green-font">
                      Azeezat Oko-Osi
                    </h3>
                    <h4 className="large nobold default-text-font white-font">
                      Chief Operations Officer
                    </h4>
                    <p>&nbsp;</p>
                    <p className="default-text-font text-line-spacing-1 white-font">
                      AI enthusiast with a background in forensic investigation,
                      audit, accounting and tax administration, Azeezat sees to
                      harnessing our range of resources with the main goal to
                      drive efficiency in our internal process and boost
                      profitability for our partner SMBs
                    </p>
                  </div>
                </span>
                <div className="block-element new-line-space cs-height-10"></div>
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
