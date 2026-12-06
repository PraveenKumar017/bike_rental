const CATEGORIES = ["All Bikes", "Petrol", "Electric", "Scooter", "Premium"];
const FUELS = ["All", "Petrol", "Electric"];

export default function FilterPanel({ filters, onChange, brands, hideTitle = false }) {
  const set = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="rounded-xl bg-card p-5">
      {!hideTitle && <h3 className="font-display text-base font-bold">Filters</h3>}

      <div className={hideTitle ? "space-y-4" : "mt-4 space-y-4"}>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Category</label>
          <select
            value={filters.category}
            onChange={(e) => set("category", e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-secondary text-foreground">{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Max price / hour (₹)</label>
          <input
            type="number"
            min={0}
            placeholder="Any"
            value={filters.maxPrice}
            onChange={(e) => set("maxPrice", e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Min price / hour (₹)</label>
          <input
            type="number"
            min={0}
            placeholder="Any"
            value={filters.minPrice}
            onChange={(e) => set("minPrice", e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Brand</label>
          <select
            value={filters.brand}
            onChange={(e) => set("brand", e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          >
            {brands.map((b) => (
              <option key={b} value={b} className="bg-secondary text-foreground">{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Fuel type</label>
          <select
            value={filters.fuelType}
            onChange={(e) => set("fuelType", e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          >
            {FUELS.map((f) => (
              <option key={f} value={f} className="bg-secondary text-foreground">{f === "All" ? "All Fuels" : f}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Availability</label>
          <select
            value={filters.availability}
            onChange={(e) => set("availability", e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          >
            <option value="available" className="bg-secondary text-foreground">Available</option>
            <option value="booked" className="bg-secondary text-foreground">Booked</option>
            <option value="maintenance" className="bg-secondary text-foreground">Maintenance</option>
          </select>
        </div>
      </div>
    </div>
  );
}
