import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="footerCTA section-padding bg-gray-100">
        <div className="middle-text max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 justify-between items-center">
          <div className="footerCtaContent max-w-[60%] w-full">
            <h2>Start your journey towards mental wellness today</h2>
            <p>
              Don't let mental health challenges hold you back from living the
              life you deserve. Take the first step towards healing and schedule
              a consultation with Satori Behavioral Health today.
            </p>
          </div>
          <div className="footerCtaBtn max-w-[40%] w-full text-right">
            <Link href="/contact-us" className="btn-default">
              Schedule Appointment
            </Link>
          </div>
        </div>
      </div>

      <div className="footerMain section-padding bg-gradient-to-r from-[var(--primary)] to-[#4152FF]">
        <div className="middle-text max-w-[1300px] mx-auto flex flex-col md:flex-row gap-8 justify-between ">
          {/* Column 1 */}
          <div className="col-1 w-full md:w-1/3 mx-auto flex flex-col gap-5">
            <a
              href="tel:+7027806200"
              className="flex items-start gap-3 text-white text-[14px]"
            >
              <Phone className="w-4 h-4 mt-[2px]" />
              <span>702.780.6200</span>
            </a>

            <a
              href="mailto:scheduling@satoribhealth.com"
              className="flex items-start gap-3 text-white text-[14px]"
            >
              <Mail className="w-4 h-4 mt-[2px]" />
              <span>scheduling@satoribhealth.com</span>
            </a>

            <a
              href="https://maps.app.goo.gl/WHK3vaif8fi7eax56"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-white text-[14px]"
            >
              <MapPin className="w-4 h-4 mt-[2px]" />
              <span>
                4045 Spencer St Suite 116 Las Vegas <br />
                Nevada 89119
              </span>
            </a>
          </div>

          {/* Column 2 */}
          <div className="col-2 w-full md:w-1/6 mx-auto text-center md:text-left">
            <h3 className="text-white font-semibold text-[16px] mb-4">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white text-[14px] hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-white text-[14px] hover:underline"
                >
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link
                  href="/patient-portal"
                  className="text-white text-[14px] hover:underline"
                >
                  Patient Portal
                </Link>
              </li>

              <li>
                <Link
                  href="/contact-us"
                  className="text-white text-[14px] hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

           {/* Column 3 */}
          <div className="col-3 w-full md:w-1/6 mx-auto text-center md:text-left">
            <h3 className="text-white font-semibold text-[16px] mb-4">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white text-[14px] hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-white text-[14px] hover:underline"
                >
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link
                  href="/patient-portal"
                  className="text-white text-[14px] hover:underline"
                >
                  Patient Portal
                </Link>
              </li>

              <li>
                <Link
                  href="/contact-us"
                  className="text-white text-[14px] hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>


          {/* Column 4 */}
          <div className="col-4 w-full md:w-1/3 mx-auto flex flex-col gap-5">
            <a
              href="tel:+7077802140"
              className="flex items-start gap-3 text-white text-[14px]"
            >
              <Phone className="w-4 h-4 mt-[2px]" />
              <span>707.780.2140</span>
            </a>

            <a
              href="mailto:schedulingca@satoribhealth.com"
              className="flex items-start gap-3 text-white text-[14px]"
            >
              <Mail className="w-4 h-4 mt-[2px]" />
              <span>schedulingca@satoribhealth.com</span>
            </a>

            <a
              href="https://maps.app.goo.gl/WHK3vaif8fi7eax56"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-white text-[14px]"
            >
              <MapPin className="w-4 h-4 mt-[2px]" />
              <span>
                3510 Unocal Place, Suite 101, Santa Rosa,
                <br /> California 95403
              </span>
            </a>
          </div>
        </div>

        <hr className="bg-white h-[2px] mt-7 mb-7" />

        <p className="text-white text-[14px] text-center">
          © 2025 Satori Behavioral Health. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
