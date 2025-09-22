import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

function Footer() {
  return (
    <div className="bg-bg-200 w-full static drop-shadow-md h-20 md:h-12 flex md:flex-row flex-col justify-between items-center px-2 py-4 md:px-10">
      <ul className="flex gap-2 md:gap-8">
        <Link>
          <Instagram color="#CDA45E"/>
        </Link>
        <Link>
          <Facebook color="#CDA45E"/>
        </Link>
        <Link>
          <Twitter color="#CDA45E"/>
        </Link>
      </ul>

      <p className="text-text text-sm">© Copyright <strong>Media Saray</strong>. All Rights Reserved</p>
    </div>
  );
}

export default Footer;
