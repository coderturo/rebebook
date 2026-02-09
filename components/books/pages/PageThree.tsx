export default function PageThree() {
  return (
    <div className="h-full w-full font-bricolage flex flex-col items-center justify-center text-[#6b4b44]">
      {/* Header */}
      <div className="pt-6 text-center px-10">
        <h2 className="text-[40px] font-extrabold tracking-tight">
          Nuestra primera cita
        </h2>
      </div>
      {/* Imagen */}
      <div className="flex-1 w-full flex items-center justify-center px-10 py-6">
        <div className="w-96 h-120 overflow-hidden rounded-3xl shadow-xl">
          <img
            src="/photos/page-3.jpeg"
            alt="Foto"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      {/* Texto abajo */}
      <div className="pb-8 text-center px-10">
        <p className="opacity-80 max-w-md font-semibold">
          Este día fue tan especial: Nuestra primera cita, nuestra primera carta
          y nuestro primer Big Boy
        </p>
      </div>
      <span className="absolute bottom-4 right-6 text-xl font-bold text-[#6b4b44]">
        3
      </span>
    </div>
  );
}
