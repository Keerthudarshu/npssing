import FooterForHome from "@/app/components/main/home/FooterForHome";

export default function MandatoryDisclosurePage() {
  return (
    <>

      {/* PAGE BANNER */}
      <section className="bg-[#FFC038] h-[105px] md:h-[120px] flex items-center justify-center px-4">
        <h1 className="text-[#0D1D85] text-2xl sm:text-3xl md:text-4xl font-bold text-center underline underline-offset-8 decoration-2">
          Mandatory Public Disclosure
        </h1>
      </section>

      {/* PAGE CONTENT */}
      <main className="bg-[#F4F5FF] min-h-screen py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 md:p-8">

              <h2 className="text-[#0D1D85] text-2xl md:text-3xl font-bold mb-6">
                Mandatory Public Disclosure
              </h2>

              <div className="w-full h-[700px] md:h-[900px] border border-gray-200 rounded-xl overflow-hidden">
                <iframe
                  src="/Mandatory%20Disclosure%20_%20SARAS%207.0.pdf"
                  title="Mandatory Public Disclosure"
                  className="w-full h-full"
                />
              </div>

            </div>
          </div>
        </div>
      </main>

      <FooterForHome />
    </>
  );
}