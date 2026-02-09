import Image from "next/image";

export default function PageOne() {
  return (
    <div className="h-full w-full font-bricolage">
      <div className="grid h-full grid-cols-12 gap-8">
        {/* Columna izquierda: foto */}
        <div className="col-span-5 flex items-center">
          {/* Contenedor con “semi-círculo” arriba */}
          <div className="relative h-130 w-full overflow-hidden rounded-t-full rounded-b-none shadow-lg">
            <Image
              src="/photos/page-1.jpeg"
              alt="Foto página 1"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Columna derecha: texto */}
        <div className="col-span-7 flex items-center">
          <div className="max-w-105">
            <h2 className="text-[40px] font-extrabold tracking-tight text-[#6b4b44]">
              Agradecimientos
            </h2>

            <p className="mt-4 text-[18px] leading-8 text-[#6b4b44]">
              Feliz San Valentin! Antes de que empieces a leer este libro,
              quiero tomarte un momento para agradecerte por tu apoyo, tiempo,
              detalles, amor que me demuestras a diario. Valoro cada momento que
              podemos compartir juntos y lo guardo en mi corazón.<br></br>
              Agradezco tambien tu paciencia, comprension en momentos dificiles
              o en donde muestro mis errores. Siempre tratare de mejorar para
              ser la mejor version de mi mismo para ti. <br></br>Gracias por ser
              mi compañera de vida, mi mejor amiga, mi confidente, mi novia y
              Dios mediante mi futura esposa/madre de mis hijos.
            </p>
          </div>
        </div>
      </div>
      <span className="absolute bottom-4 right-6 text-xl font-bold text-[#6b4b44]">
        1
      </span>
    </div>
  );
}
