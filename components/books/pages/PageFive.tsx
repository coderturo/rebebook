export default function PageFive() {
  return (
    <div className="h-full w-full font-bricolage text-[#6b4b44] flex flex-col items-center px-12 py-8">
      <h2 className="text-[40px] font-extrabold tracking-tight">Disculpas</h2>
      <div className="w-56 h-56 rounded-full overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.18)] mt-4 mb-8">
        <img
          src="/photos/page-5.jpeg"
          className="w-full h-full object-cover object-[center_30%]"
        />
      </div>
      <p className="text-[22px] leading-relaxed text-center max-w-205">
        Aunque se que no te gusta que me disculpe, por cualquier cosa, quiero
        tomar una pagina de este regalo para poder agradecerte por ser tan
        comprensible conmigo, por entender mis errores, mis defectos, se que
        nadie es perfecto y ambos tenemos cosas que mejorar, pero es importante
        tambien agradecer y reconocer el sacrificio que hacemos ambos a diario.
        Lamento si alguna vez mis palabra o acciones te hacen sobrepensar o
        sentir mal, no es mi intencion nunca. Siente libre de decirmelo para si
        es necesario explicarte mil veces.
      </p>
      <span className="absolute bottom-4 right-6 text-xl font-bold text-[#6b4b44]">
        5
      </span>
    </div>
  );
}
