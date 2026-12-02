import { create } from "zustand"

export const useMapStore = create((set) => ({
  selectedItem: null,
  setSelectedItem: (selectedItem) => {
    set({ selectedItem: selectedItem?.features[0]?.properties || null })
  },
  showSatellite: true,
  setShowSatellite: (showSatellite) => set({ showSatellite }),
  toggleSatellite: () =>
    set((state) => ({ showSatellite: !state.showSatellite })),
  showFloodLayers: true,
  toggleFloodLayers: () =>
    set((state) => {
      const showFloodLayers = !state.showFloodLayers
      return {
        showFloodLayers,
        showNoFloodLayers: showFloodLayers
          ? state.showNoFloodLayers
          : showFloodLayers,
      }
    }),
  showNoFloodLayers: false,
  toggleNoFloodLayers: () =>
    set((state) => {
      const showNoFloodLayers = !state.showNoFloodLayers
      return {
        showNoFloodLayers,
        showFloodLayers: showNoFloodLayers
          ? showNoFloodLayers
          : state.showFloodLayers,
      }
    }),
  showPermanentWater: true,
  togglePermanentWater: () =>
    set((state) => ({ showPermanentWater: !state.showPermanentWater })),

  showCityLimits: true,
  toggleCityLimits: () =>
    set((state) => {
      const showCityLimits = !state.showCityLimits
      return {
        showCityLimits,
        showIrrigationDistricts: showCityLimits
          ? false
          : state.showIrrigationDistricts,
        showDrainageDistricts: showCityLimits
          ? false
          : state.showDrainageDistricts,
      }
    }),

  showIrrigationDistricts: false,
  toggleIrrigationDistricts: () =>
    set((state) => {
      const showIrrigationDistricts = !state.showIrrigationDistricts
      return {
        showIrrigationDistricts,
        showCityLimits: showIrrigationDistricts ? false : state.showCityLimits,
        showDrainageDistricts: showIrrigationDistricts
          ? false
          : state.showDrainageDistricts,
      }
    }),

  showDrainageDistricts: false,
  toggleDrainageDistricts: () =>
    set((state) => {
      const showDrainageDistricts = !state.showDrainageDistricts
      return {
        showDrainageDistricts,
        showIrrigationDistricts: showDrainageDistricts
          ? false
          : state.showIrrigationDistricts,
        showCityLimits: showDrainageDistricts ? false : state.showCityLimits,
      }
    }),
}))
