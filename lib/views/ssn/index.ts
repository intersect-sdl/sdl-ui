// SSN/SOSA read-only detail views.
// These use PropertyList + PropertyDisplay from `$lib/views/resource`
// and expect instances of the resource classes from `@sdl/rdf/vocab/ssn`.
export { default as DeploymentDetailView } from "./DeploymentDetailView.svelte";
export { default as FeatureOfInterestDetailView } from "./FeatureOfInterestDetailView.svelte";
export { default as ObservablePropertyDetailView } from "./ObservablePropertyDetailView.svelte";
export { default as ObservationDetailView } from "./ObservationDetailView.svelte";
export { default as PlatformDetailView } from "./PlatformDetailView.svelte";
export { default as ProcedureDetailView } from "./ProcedureDetailView.svelte";
export { default as SensorDetailView } from "./SensorDetailView.svelte";
export { default as SystemDetailView } from "./SystemDetailView.svelte";

// Domain-specific editor / visualization views.
export { default as PlatformEditor } from "./PlatformEditor.svelte";
export { default as PlatformVisualizationView } from "./PlatformVizualizationView.svelte";
export { default as SystemBrowser } from "./SystemBrowser.svelte";
