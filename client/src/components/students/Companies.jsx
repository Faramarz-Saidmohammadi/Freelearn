function Companies() {
  return (
    <div className="pt-16">
      <p className="text-base text-gray-600 font-medium">
        Why learners choose <span className="text-purple-600">FREELEARN</span>
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 md:mt-10 mt-5">
        <div className="px-5 py-3 rounded-full bg-purple-50 text-purple-700 border border-purple-100 text-sm font-medium">
          100% Free Courses
        </div>

        <div className="px-5 py-3 rounded-full bg-pink-50 text-pink-700 border border-pink-100 text-sm font-medium">
          Learn Anytime
        </div>

        <div className="px-5 py-3 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-sm font-medium">
          Progress Tracking
        </div>
        <div className="px-5 py-3 rounded-full bg-yellow-50 text-yellow-700 border border-yellow-100 text-sm font-medium">
          Educator Dashboard
        </div>
      </div>
    </div>
  );
}

export default Companies;
