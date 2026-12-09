import { FaRuler, FaGem, FaShapes, FaStar, FaInfoCircle } from "react-icons/fa";

export default function PendantGuide() {
  const guideItems = [
    {
      title: "Pendant Size",
      description:
        "Understand how pendant dimensions affect appearance and comfort. Smaller pendants are elegant, while larger designs make a bold statement.",
      icon: <FaRuler className="w-10 h-10 text-[#c5a47e]" />,
    },
    {
      title: "Metal Type",
      description:
        "Choose from white gold, yellow gold, rose gold, or platinum. Each metal creates a unique look and affects durability.",
      icon: <FaGem className="w-10 h-10 text-[#c5a47e]" />,
    },
    {
      title: "Chain Style",
      description:
        "Classic cable, box, or snake chains pair differently with pendant styles. Pick a chain that complements the design.",
      icon: <FaShapes className="w-10 h-10 text-[#c5a47e]" />,
    },
    {
      title: "Diamond Quality",
      description:
        "If your pendant includes diamonds, consider the 4Cs—cut, color, clarity, and carat—to achieve the perfect sparkle.",
      icon: <FaGem className="w-10 h-10 text-[#c5a47e]" />, // Diamond replacement
    },
    {
      title: "Wearability",
      description:
        "Think about daily wear, events, or gifting. Lightweight pendants suit daily use, while heavy ones are great for occasions.",
      icon: <FaStar className="w-10 h-10 text-[#c5a47e]" />,
    },
    {
      title: "Care & Maintenance",
      description:
        "Regular cleaning helps maintain shine. Avoid chemicals and store pendants separately to prevent scratching.",
      icon: <FaInfoCircle className="w-10 h-10 text-[#c5a47e]" />,
    },
  ];

  return (
    <div className="w-full bg-white py-16 mt-30">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#523a25] mb-4">
          Pendant Buying Guide
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Everything you need to know before choosing the perfect pendant.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          {guideItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 hover:shadow-xl transition-all"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-[#523a25] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
