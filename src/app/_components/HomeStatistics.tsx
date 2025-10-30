const HomeStatistics = () => {
  return (
    <section className="py-20 px-4 border-t border-slate-700">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          By The Numbers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: "50K+", label: "Active Influencers" },
            { number: "10K+", label: "Brands Partnered" },
            { number: "$100M+", label: "Collaborations Value" },
            { number: "95%", label: "Success Rate" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">
                {stat.number}
              </div>
              <p className="text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeStatistics;
