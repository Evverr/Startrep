import imgImage from "figma:asset/54346934d2917e9737b037afceaa3d788b048ba8.png";

const bodyText = `Одеколон — это не просто аромат, а целая история, заключённая во флаконе. Его свежие ноты способны пробуждать воспоминания и эмоции. Слово «одеколон» происходит от города Кёльн, где он был впервые создан. Лёгкий цитрусовый аккорд делает его универсальным и освежающим. Он часто ассоциируется с чистотой и утренней прохладой. Несмотря на простоту, хороший одеколон требует тонкого баланса компонентов. В его составе можно встретить бергамот, лимон, нероли и розмарин.`;

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white font-['Inter',sans-serif]">
      {/* Hero Section */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          background: "linear-gradient(193deg, rgb(255, 210, 210) 15%, rgb(169, 195, 255) 87%)",
          minHeight: "700px",
        }}
      >
        {/* Decorative background image — large, very faint */}
        <div
          className="absolute pointer-events-none select-none"
          style={{
            width: "130%",
            height: "120%",
            top: "-10%",
            left: "-5%",
            opacity: 0.07,
          }}
        >
          <img
            alt=""
            src={imgImage}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-8 md:px-16 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            {/* Left: text + button */}
            <div className="flex flex-col gap-6 max-w-2xl">
              <h1
                className="text-black"
                style={{
                  fontFamily: "'Fjord One', serif",
                  fontSize: "clamp(48px, 7vw, 75px)",
                  lineHeight: "normal",
                  fontWeight: 400,
                }}
              >
                Fjord title
              </h1>

              <p
                className="text-black"
                style={{
                  fontFamily: "'Cormorant Infant', serif",
                  fontWeight: 600,
                  fontSize: "clamp(16px, 2vw, 22px)",
                  lineHeight: "1.7",
                }}
              >
                {bodyText}
              </p>

              <div className="mt-4">
                <button
                  className="bg-white rounded-xl px-10 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(18px, 2.5vw, 28px)",
                    color: "#454545",
                  }}
                >
                  Кнопка
                </button>
              </div>
            </div>

            {/* Right: cologne bottle image */}
            <div
              className="shrink-0 self-end md:self-auto"
              style={{ width: "clamp(160px, 20vw, 260px)" }}
            >
              <img
                alt="Cologne bottle"
                src={imgImage}
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Second Section */}
      <section className="relative w-full bg-white overflow-hidden" style={{ minHeight: "500px" }}>
        {/* Decorative background image — large, very faint, bottom-left */}
        <div
          className="absolute pointer-events-none select-none"
          style={{
            width: "110%",
            height: "130%",
            bottom: "-20%",
            left: "-40%",
            opacity: 0.07,
          }}
        >
          <img
            alt=""
            src={imgImage}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 py-20 md:py-28 flex flex-col items-center text-center gap-8">
          <h2
            style={{
              fontFamily: "'Fjord One', serif",
              fontSize: "clamp(48px, 7vw, 75px)",
              lineHeight: "normal",
              fontWeight: 400,
              color: "#1443c6",
            }}
          >
            Fjord title
          </h2>

          <p
            className="text-black"
            style={{
              fontFamily: "'Cormorant Infant', serif",
              fontWeight: 600,
              fontSize: "clamp(16px, 2vw, 22px)",
              lineHeight: "1.7",
            }}
          >
            {bodyText}
          </p>
        </div>
      </section>
    </div>
  );
}
