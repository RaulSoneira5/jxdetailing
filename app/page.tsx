import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Sparkles, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-black text-white"
      style={{
        backgroundImage: "url('/logo/jxdetailing-logo.png')",
        backgroundPosition: "center",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10">
        {/* NAVBAR */}
        <nav className="flex items-center justify-between p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">JX Detailing</h1>

        <Button>
          Reservar
        </Button>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6">
        <h2 className="text-6xl font-bold max-w-4xl leading-tight">
          Lavado y detailing profesional a domicilio
        </h2>

        <p className="text-white/70 mt-6 max-w-2xl text-lg">
          Dejamos tu coche impecable sin que tengas que moverte de casa.
        </p>

        <div className="flex gap-4 mt-8">
          <Button size="lg">
            Reservar cita
          </Button>

          <Button variant="outline" size="lg">
            Ver servicios
          </Button>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="grid md:grid-cols-3 gap-6 px-6 pb-24 max-w-6xl mx-auto">

        <Card className="bg-white/5 border-white/10 text-white">
          <CardContent className="p-6">
            <Car className="mb-4" size={40} />

            <h3 className="text-2xl font-semibold mb-2">
              Lavado exterior
            </h3>

            <p className="text-white/70">
              Limpieza completa de carrocería y llantas.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 text-white">
          <CardContent className="p-6">
            <Sparkles className="mb-4" size={40} />

            <h3 className="text-2xl font-semibold mb-2">
              Detailing premium
            </h3>

            <p className="text-white/70">
              Tratamientos avanzados para dejar el coche como nuevo.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 text-white">
          <CardContent className="p-6">
            <ShieldCheck className="mb-4" size={40} />

            <h3 className="text-2xl font-semibold mb-2">
              Protección cerámica
            </h3>

            <p className="text-white/70">
              Protección duradera y brillo espectacular.
            </p>
          </CardContent>
        </Card>

      </section>
      </div>
    </main>
  );
}