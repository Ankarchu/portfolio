import { Palette, Cog } from "lucide-react";

const Card = () => {
  return (
    <section className="flex flex-col md:flex-row gap-25 justify-center p-15 bg-gray-50">
      {/* Design Card */}
      <div className="flex-1 max-w-sm bg-gradient-to-b from-purple-50 to-white rounded-2xl shadow-md p-15">
        <div className="flex items-center mb-10">
          <div className="p-5 rounded-full bg-purple-100">
            <Palette className="w-10 h-15 text-purple-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Design</h2>
        <p className="text-gray-700 leading-relaxed">
          I’m probably not the typical designer positioned behind an illustrator
          artboard adjusting pixels, but I design. Immersed in stylesheets
          tweaking font sizes and contemplating layouts is where you’ll find me.
          I’m committed to creating fluent user experiences while staying
          fashionable.
        </p>
      </div>

      {/* Engineering Card */}
      <div className="flex-1 max-w-sm bg-gradient-to-b from-blue-50 to-white rounded-2xl shadow-md p-15">
        <div className="flex items-center mb-10">
          <div className="p-5 rounded-full bg-blue-100">
            <Cog className="w-10 h-15 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Engineering</h2>
        <p className="text-gray-700 leading-relaxed">
          In building JavaScript applications, I’m equipped with just the right
          tools, and can absolutely function independently to deliver fast,
          resilient solutions optimized for scale—performance and scalability
          are priorities on my radar.
        </p>
      </div>
    </section>
  );
}
export default Card;