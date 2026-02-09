export default function PageFour() {
  return (
    <div className="h-full w-full font-bricolage text-[#6b4b44] px-10 py-8 flex flex-col">
      <div className="pt-2.5 text-center px-10">
        <h2 className="text-[40px] font-extrabold tracking-tight leading-none ">
          ¿Por qué tú?
        </h2>
        <p className="mt-5 text-[22px] leading-relaxed  max-w-185">
          Porque contigo puedo ser yo mismo sin miedo. Desde que entendí cuánto
          me importabas, supe que eras especial. Pensar en ti me llena de amor y
          el deseo de caminar juntos siempre. A tu lado he crecido y me inspiras
          a ser mejor cada día, acercándome más a Dios. Admiro tu fortaleza y
          los valores que compartimos. Te elegiría todos los días, porque
          contigo soy auténtico, amado y comprendido. Por eso, la respuesta es
          simple: eres tú.
        </p>

        <div className="flex-1 flex items-end justify-center pt-14 pb-2 rotate-3">
          <img
            src="/photos/page-4.jpeg"
            alt="Foto"
            className="w-100 h-55 object-cover rounded-[40px] shadow-xl"
          />
        </div>
      </div>
      <span className="absolute bottom-4 right-6 text-xl font-bold text-[#6b4b44]">
        4
      </span>
    </div>
  );
}
