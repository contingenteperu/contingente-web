import { useState, useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { proyectosMapa } from "../data/contingente.js";

function CambiarVista({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom, map]);
  return null;
}

export default function VisorMapa() {
  const [activo, setActivo] = useState(proyectosMapa[0]);

  return (
    <div className="grid lg:grid-cols-12 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      {/* Panel lateral estilo iMappin */}
      <div className="lg:col-span-4 border-b-4 lg:border-b-0 lg:border-r-4 border-black p-6 flex flex-col justify-between bg-stone-100">
        <div>
          <span className="inline-block bg-black text-white text-xs font-bold uppercase px-2 py-1 mb-3">
            Cartografía Viva · WGS84
          </span>
          <h3 className="text-2xl font-black uppercase leading-tight mb-2">
            Territorios en Movimiento
          </h3>
          <p className="text-sm text-stone-700 mb-6">
            Selecciona un proceso territorial para explorar su ubicación y ficha de acompañamiento.
          </p>

          <div className="space-y-3">
            {proyectosMapa.map((proy) => {
              const seleccionado = activo.id === proy.id;
              return (
                <button
                  key={proy.id}
                  onClick={() => setActivo(proy)}
                  className={`w-full text-left p-3 border-2 border-black transition-all ${
                    seleccionado
                      ? "bg-lime-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -translate-x-0.5 -translate-y-0.5"
                      : "bg-white hover:bg-stone-200"
                  }`}
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-600">
                    {proy.eje}
                  </div>
                  <div className="font-extrabold text-sm mt-0.5">{proy.nombre}</div>
                  <div className="text-xs text-stone-700 mt-1">{proy.territorio}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t-2 border-black text-xs text-stone-700">
          <strong>Ficha activa:</strong> {activo.resumen}
        </div>
      </div>

      {/* Contenedor del mapa Leaflet */}
      <div className="lg:col-span-8 h-[460px] lg:h-[540px] relative z-0">
        <MapContainer
          center={activo.coords}
          zoom={activo.zoom}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <CambiarVista center={activo.coords} zoom={activo.zoom} />

          {proyectosMapa.map((proy) => (
            <CircleMarker
              key={proy.id}
              center={proy.coords}
              radius={activo.id === proy.id ? 14 : 9}
              pathOptions={{
                color: "#000000",
                weight: 3,
                fillColor: activo.id === proy.id ? "#bef264" : "#38bdf8",
                fillOpacity: 0.95
              }}
              eventHandlers={{
                click: () => setActivo(proy)
              }}
            >
              <Popup>
                <div className="font-sans">
                  <span className="text-[10px] font-bold uppercase bg-black text-white px-1.5 py-0.5">
                    {proy.eje}
                  </span>
                  <h4 className="font-bold text-sm mt-1">{proy.nombre}</h4>
                  <p className="text-xs text-gray-600 mt-1">{proy.resumen}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
