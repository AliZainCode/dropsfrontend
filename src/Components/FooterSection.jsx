import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

export default function Footer() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const loadFooter = async () => {
      try {
        const res = await fetch("/footerData.json");
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Footer JSON Error:", error);
      }
    };

    loadFooter();
  }, []);

  if (!data) {
    return (
      <footer className="bg-white border-t border-gray-200 text-center py-6">
        Loading footer...
      </footer>
    );
  }

  return (
    <footer className="bg-white text-gray-800 border-t border-gray-200 w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Abu Dhabi Branches */}
          <div>
            <h3 className="font-semibold text-xl mb-3 text-[#505050]">
              Abu Dhabi Branches
            </h3>
            <ul className="space-y-2 text-sm">
              {data?.branches?.abuDhabi?.map((b, i) => (
                <li key={i}>
                  <a
                    href={`tel:${b.phone}`}
                    className="underline font-bold text-[rgba(0,17,40,0.85)]"
                  >
                    {b.name} {b.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Al Ain Branches */}
          <div>
            <h3 className="font-semibold text-xl mb-3 text-[#505050]">
              Al Ain Branches
            </h3>
            <ul className="space-y-2 text-sm">
              {data?.branches?.alAin?.map((b, i) => (
                <li key={i}>
                  <a
                    href={b.phone ? `tel:${b.phone}` : "#"}
                    className="underline font-bold text-[rgba(0,17,40,0.85)]"
                  >
                    {b.name} {b.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Emails */}
          <div>
            <h3 className="font-semibold text-xl mb-3 text-[#505050]">
              Contact Us
            </h3>
            <ul className="space-y-2 text-sm">
              {data?.contacts?.map((c, i) => (
                <li key={i}>
                  <a
                    href={c.link}
                    className="hover:underline font-bold text-[rgba(0,17,40,0.85)]"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App Download */}
          <div className="flex flex-col items-start md:pl-12">
            <h3 className="font-semibold text-lg mb-3">Download App</h3>

            <div className="flex space-x-3 md:block md:w-[7rem]">
              {data?.downloads?.map((d, i) => (
                <img key={i} src={d.img} alt={d.label} className="h-12" />
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Language */}
          <div className="flex items-center gap-2">
            <Globe size={18} />
            <select className="border border-gray-300 rounded px-3 py-1 text-sm">
              <option>English</option>
              <option>Arabic</option>
            </select>
          </div>

          {/* Payments */}
          <div className="flex flex-wrap justify-center gap-3">
            {data?.payments?.map((p, i) => (
              <img key={i} src={p.img} alt={p.alt} className="h-8" />
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-gray-500 mt-6">
          © 2025, Drops Pharmacy · Privacy Policy · Terms of Service
        </div>
      </div>
    </footer>
  );
}
