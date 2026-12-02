import mapboxgl from "mapbox-gl"

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]
  )
}

const DISTRICT_STATUS = { A: "Active", I: "Inactive" }

function districtRows(p) {
  return [
    ["County", p.COUNTY],
    ["Acres", p.COGO_ACRES],
    ["Status", DISTRICT_STATUS[p.STATUS] ?? p.STATUS],
  ]
}

// Fill layer id -> how to describe a hovered feature from it
const TOOLTIP_LAYERS = {
  "cities-fill": (p) => ({
    title: p.CITY_NM,
    label: "City",
    rows: [
      ["County seat", p.CNTY_SEAT_FLAG === "Y" ? "Yes" : null],
      ["Population (2022)", p.POP2022?.toLocaleString()],
    ],
  }),
  "drainage-districts-fill": (p) => ({
    title: p.NAME,
    label: "Drainage district",
    rows: districtRows(p),
  }),
  "irrigation-districts-fill": (p) => ({
    title: p.NAME,
    label: "Irrigation district",
    rows: districtRows(p),
  }),
}

function tooltipHtml(features) {
  return features
    .map((f) => {
      const { title, label, rows } = TOOLTIP_LAYERS[f.layer.id](f.properties)
      // const rowsHtml = rows
      //   .filter(([, v]) => v != null && v !== "")
      //   .map(([k, v]) =>
      //     [
      //       `<div style="display:flex;justify-content:space-between;gap:0.75rem">`,
      //       `<span style="color:#666">${escapeHtml(k)}</span>`,
      //       `<span>${escapeHtml(v)}</span>`,
      //       `</div>`,
      //     ].join("")
      //   )
      //   .join("")
      return [
        `<div style="margin-bottom:0.5rem;font-size:0.875rem;min-width:120px;">`,
        `<div style="font-size:0.75rem;font-weight:600;text-transform:uppercase;color:#666">${escapeHtml(label)}</div>`,
        `<div style="font-weight:600;line-height:1.25;">${escapeHtml(title ?? "Unknown")}</div>`,
        // `${rowsHtml}`,
        `</div>`,
      ].join("")
    })
    .join("")
}

export default function addTooltip(map) {
  // One map-level handler survives style swaps and layers being toggled,
  // and shows every overlapping feature (e.g. a city inside a district)
  const popup = new mapboxgl.Popup({
    closeButton: false,
    closeOnClick: false,
    offset: 12,
    maxWidth: "280px",
  })

  map.on("mousemove", (e) => {
    const layers = Object.keys(TOOLTIP_LAYERS).filter((id) => map.getLayer(id))
    // A polygon spanning tile boundaries is returned once per tile, so dedupe
    const seen = new Set()
    const features = (
      layers.length ? map.queryRenderedFeatures(e.point, { layers }) : []
    ).filter((f) => {
      const key = `${f.layer.id}:${JSON.stringify(f.properties)}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    if (!features.length) {
      map.getCanvas().style.cursor = ""
      popup.remove()
      return
    }
    map.getCanvas().style.cursor = "pointer"
    popup.setLngLat(e.lngLat).setHTML(tooltipHtml(features)).addTo(map)
  })

  map.on("mouseout", () => {
    map.getCanvas().style.cursor = ""
    popup.remove()
  })
}
