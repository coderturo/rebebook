import Image from "next/image";

export default function PageTwo() {
  return (
    <div className="h-full w-full font-bricolage flex items-center">
      {/* Grid principal */}
      <div className="grid grid-cols-[auto_1fr] gap-6 w-full">
        {/* IZQUIERDA — Fotos */}
        <div className="flex flex-col gap-6">
          <img
            src="/photos/page-2f.jpeg"
            className="w-65 aspect-square object-cover rounded-2xl shadow-lg -rotate-2"
          />

          <img
            src="/photos/page-2fs.jpeg"
            className="w-65 aspect-square object-cover rounded-2xl shadow-lg rotate-2"
          />
        </div>

        {/* DERECHA — Texto */}
        <div className="flex flex-col justify-center text-[#6b4b44]">
          <h2 className="text-[40px] font-extrabold tracking-tight text-[#6b4b44]">¿Como nos conocimos?</h2>

          <p className="leading-relaxed ">
            Aunque es un poco ambiguo decir exactamente cómo nos conocimos, agradezco a Dios por 
            todas las oportunidades que nos ha dado para cruzar nuestros caminos. Recuerdo mucho esas tardes
            donde solia hablar con tu prima y me comentaba de ti. <br></br>
            <br></br> Desde aquel entonces sentí esa curiosidad por conocerte, algo dentro de mi me decia que eras
            alguien especial. Me parece curioso que tengo recuerdos de ese entonces de llevarme muy bien contigo, aunque
            no hablabamos mucho, era muy divertido cada que me escribias. <br></br> <br></br>
            Despues de años fue donde siento yo que realmente nos conocimos, donde te escribi por Instagram por tu
            cumpleaños donde empezo realmente todo. Durante meses hablamos a diario, donde fue dias antes de mi cumpleaños, 
            en la salida, que, me habia dado cuenta que estaba perdidamente enamorado de ti. Curiosamente tu te enamoraste 
            de mi en mi cumpleaños. <br></br> <br></br>

            Desde ese momento hasta ahora y espero que sea asi hasta el resto de nuestras vidas, te he venido conociendo 
            y tu a mi, ambos tenemos virtudes, defectos pero las lidiamos y aceptamos, eso es lo bonito de nuestra relacion.
            Como dice esa cancion que te dedique: "Love your perfect imperfections. <br></br> <br></br>
            </p>
        </div>
      </div>
            <span className="absolute bottom-4 right-6 text-xl font-bold text-[#6b4b44]">
        2
      </span>
    </div>
  );
}
