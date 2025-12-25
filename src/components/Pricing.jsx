const plans = [
  {
    name: "Basic",
    price: "$10",
    period: "Free",
    features: [
      "Limited job matches",
      "Basic profile",
      "Community access",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$29",
    period: "/month",
    features: [
      "High-match job recommendations",
      "Reverse job board access",
      "Priority visibility to companies",
      "Interview prep tools",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    features: [
      "Everything in Premium",
      "Dedicated career advisor",
      "Auto-apply system",
      "Salary negotiation insights",
      "24/7 support",
    ],
    highlighted: false,
  },
]

const Pricing = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-500 to-gray-700 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold mb-16">Choose Your Plan</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 flex flex-col transition-all
                bg-white/15 backdrop-blur-xl
                border border-white/20
                hover:bg-white/20 hover:border-white/40
                ${
                  plan.highlighted
                    ? "scale-105 ring-2 ring-white/60 shadow-2xl"
                    : ""
                }`}
            >
              {/* Plan Name */}
              <h3 className="text-2xl font-semibold mb-4 text-white">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">
                  {plan.price}
                </span>
                <span className="text-blue-100 ml-1">
                  {plan.period}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 text-left flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-green-300 font-bold">✔</span>
                    <span className="text-blue-100">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-3 rounded-xl font-semibold transition
                  ${
                    plan.highlighted
                      ? "bg-white text-gray-900 hover:bg-gray-100"
                      : "border border-white text-white hover:bg-white hover:text-gray-900"
                  }`}
              >
                Get Started
              </button>

              {/* Glass glow */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing

