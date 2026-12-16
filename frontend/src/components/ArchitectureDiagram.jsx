import { useState } from "react";
import { FiArrowRight, FiArrowDown, FiLayers } from "react-icons/fi";
import { architectureBlueprints } from "../data/portfolioData";

const ArchitectureDiagram = ({ blueprintId }) => {
  const blueprint = architectureBlueprints[blueprintId];
  const [selectedId, setSelectedId] = useState(blueprint?.layers[0]?.id ?? null);

  if (!blueprint) return null;

  const activeLayer =
    blueprint.layers.find((layer) => layer.id === selectedId) || blueprint.layers[0];

  return (
    <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
        <div className="flex items-center gap-2">
          <FiLayers className="text-[var(--accent)] shrink-0" size={14} />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-medium">
            {blueprint.title}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Click a node to inspect
        </span>
      </div>

      {/* Node pipeline: vertical on small screens, proportional flex row on md+ */}
      <div className="mt-4 flex flex-col md:flex-row md:items-stretch gap-2">
        {blueprint.layers.map((layer, index) => {
          const isActive = layer.id === activeLayer?.id;
          return (
            <div key={layer.id} className="contents">
              <button
                type="button"
                onClick={() => setSelectedId(layer.id)}
                className={`flex-1 min-w-0 text-left rounded-lg border px-3 py-2.5 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--bg-surface)] shadow-sm"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
                    {layer.tag}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      isActive ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs font-semibold text-[var(--text-primary)] leading-snug">
                  {layer.name}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)] truncate">
                  {layer.tech}
                </p>
              </button>

              {index < blueprint.layers.length - 1 && (
                <div className="flex items-center justify-center py-0.5 md:py-0 md:w-4 shrink-0 text-[var(--text-muted)]">
                  <FiArrowDown className="md:hidden" size={14} />
                  <FiArrowRight className="hidden md:block" size={14} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeLayer && (
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5">
          <span className="font-mono text-[11px] font-semibold text-[var(--accent)] shrink-0">
            [{activeLayer.name}]
          </span>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {activeLayer.detail}
          </p>
        </div>
      )}
    </div>
  );
};

export default ArchitectureDiagram;
