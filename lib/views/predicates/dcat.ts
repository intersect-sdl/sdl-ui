/**
 * Hand-curated DCAT/DCT/FOAF/PROV/ADMS predicate registry.
 *
 * Temporary scaffold: this file will be replaced 1:1 by an artefact
 * generated from the LinkML schema (`@sdl/schema/predicates`) once
 * that package is published.
 *
 * Keys match the runtime field names exposed by `@sdl/rdf` resource
 * classes (e.g. `Catalog.publisher`, `Resource.landingPage`), not the
 * snake_case slot names used in the LinkML source.
 */

export interface PredicateMeta {
  /** Human-friendly label (sentence case). */
  label: string;
  /** CURIE form, e.g. `"dct:publisher"`. */
  predicate: string;
  /** Fully-resolved IRI. */
  iri: string;
  /**
   * Render strategy for `<PropertyDisplay>` and widget choice for
   * `<PropertyField>`. Display-only forms (`html`) are tolerated by
   * `<PropertyDisplay>`; `<PropertyField>` falls back to `text` for
   * any value it does not handle natively.
   */
  as: "text" | "link" | "date" | "uri" | "lang" | "boolean" | "number" | "enum" | "resource" | "html";
  /** Whether the slot can carry multiple values. */
  multivalued: boolean;
  /** Optional one-line description (used in tooltips). */
  description?: string;
  /** Optional enumeration of allowed values when `as = "enum"`. */
  enum?: { value: string; label?: string }[];
}

const DCAT = "http://www.w3.org/ns/dcat#";
const DCT = "http://purl.org/dc/terms/";
const FOAF = "http://xmlns.com/foaf/0.1/";
const PROV = "http://www.w3.org/ns/prov#";
const ADMS = "http://www.w3.org/ns/adms#";
const ODRL = "http://www.w3.org/ns/odrl/2/";
const RDFS = "http://www.w3.org/2000/01/rdf-schema#";
const SSN = "http://www.w3.org/ns/ssn/";
const SOSA = "http://www.w3.org/ns/sosa/";

/** Helper used while hand-curating; will be removed once generated. */
function p(
  label: string,
  predicate: string,
  iri: string,
  as: PredicateMeta["as"],
  multivalued = false,
  description?: string,
): PredicateMeta {
  return { label, predicate, iri, as, multivalued, description };
}

export const PREDICATES: Record<string, PredicateMeta> = {
  // --- dcat:Resource (base) ----------------------------------------
  title: p("Title", "dct:title", DCT + "title", "lang", true, "A name given to the resource."),
  description: p(
    "Description",
    "dct:description",
    DCT + "description",
    "lang",
    true,
    "A free-text account of the resource.",
  ),
  identifier: p(
    "Identifier",
    "dct:identifier",
    DCT + "identifier",
    "text",
    true,
    "A unique identifier of the resource.",
  ),
  issued: p(
    "Released",
    "dct:issued",
    DCT + "issued",
    "date",
    false,
    "Date of formal issuance (publication) of the resource.",
  ),
  modified: p(
    "Last modified",
    "dct:modified",
    DCT + "modified",
    "date",
    false,
    "Most recent date on which the resource was changed.",
  ),
  language: p("Language", "dct:language", DCT + "language", "link", true, "A language of the resource."),
  publisher: p(
    "Publisher",
    "dct:publisher",
    DCT + "publisher",
    "link",
    true,
    "The entity responsible for making the resource available.",
  ),
  contactPoint: p(
    "Contact point",
    "dcat:contactPoint",
    DCAT + "contactPoint",
    "link",
    true,
    "Relevant contact information for the catalogued resource.",
  ),
  landingPage: p(
    "Landing page",
    "dcat:landingPage",
    DCAT + "landingPage",
    "link",
    true,
    "A web page that can be navigated to in a browser to gain access to the resource.",
  ),
  theme: p("Theme", "dcat:theme", DCAT + "theme", "link", true, "A main category of the resource."),
  keyword: p("Keywords", "dcat:keyword", DCAT + "keyword", "text", true, "A keyword or tag describing the resource."),
  accessRights: p(
    "Access rights",
    "dct:accessRights",
    DCT + "accessRights",
    "text",
    false,
    "Information about who can access the resource.",
  ),
  rights: p("Rights", "dct:rights", DCT + "rights", "text", true, "Information about rights held in and over the resource."),
  license: p(
    "License",
    "dct:license",
    DCT + "license",
    "link",
    false,
    "A legal document under which the resource is made available.",
  ),
  conformsTo: p(
    "Conforms to",
    "dct:conformsTo",
    DCT + "conformsTo",
    "link",
    true,
    "An established standard the resource conforms to.",
  ),
  creator: p("Creator", "dct:creator", DCT + "creator", "link", true, "The entity responsible for producing the resource."),
  relation: p(
    "Related",
    "dct:relation",
    DCT + "relation",
    "link",
    true,
    "A resource with an unspecified relationship to the catalogued resource.",
  ),
  qualifiedAttribution: p(
    "Qualified attribution",
    "prov:qualifiedAttribution",
    PROV + "qualifiedAttribution",
    "link",
    true,
    "Link to an Agent having some form of responsibility for the resource.",
  ),
  qualifiedRelation: p(
    "Qualified relation",
    "dcat:qualifiedRelation",
    DCAT + "qualifiedRelation",
    "link",
    true,
    "Link to a description of a relationship with another resource.",
  ),
  hasVersion: p("Has version", "dct:hasVersion", DCT + "hasVersion", "link", true),
  isVersionOf: p("Is version of", "dct:isVersionOf", DCT + "isVersionOf", "link", true),
  hasCurrentVersion: p("Has current version", "dcat:hasCurrentVersion", DCAT + "hasCurrentVersion", "link", false),
  previousVersion: p("Previous version", "dcat:prev", DCAT + "prev", "link", false),
  replaces: p("Replaces", "dct:replaces", DCT + "replaces", "link", true),
  isReferencedBy: p("Is referenced by", "dct:isReferencedBy", DCT + "isReferencedBy", "link", true),
  version: p("Version", "adms:version", ADMS + "version", "text", false),
  versionNotes: p("Version notes", "adms:versionNotes", ADMS + "versionNotes", "text", true),
  status: p("Status", "adms:status", ADMS + "status", "text", false),
  first: p("First", "dcat:first", DCAT + "first", "link", false),
  last: p("Last", "dcat:last", DCAT + "last", "link", false),
  prev: p("Previous", "dcat:prev", DCAT + "prev", "link", false),
  hasPart: p("Has part", "dct:hasPart", DCT + "hasPart", "link", true),
  hasPolicy: p("Has policy", "odrl:hasPolicy", ODRL + "hasPolicy", "link", false),
  dcttype: p("Type", "dct:type", DCT + "type", "link", true),

  // --- dcat:Dataset ------------------------------------------------
  distribution: p(
    "Distribution",
    "dcat:distribution",
    DCAT + "distribution",
    "link",
    true,
    "A representation of the dataset.",
  ),
  accrualPeriodicity: p("Frequency", "dct:accrualPeriodicity", DCT + "accrualPeriodicity", "text", false),
  spatial: p("Spatial coverage", "dct:spatial", DCT + "spatial", "text", false),
  spatialResolutionInMeters: p(
    "Spatial resolution (m)",
    "dcat:spatialResolutionInMeters",
    DCAT + "spatialResolutionInMeters",
    "text",
    true,
  ),
  temporal: p("Temporal coverage", "dct:temporal", DCT + "temporal", "text", true),
  temporalResolution: p("Temporal resolution", "dcat:temporalResolution", DCAT + "temporalResolution", "text", true),
  wasGeneratedBy: p("Generated by", "prov:wasGeneratedBy", PROV + "wasGeneratedBy", "link", true),

  // --- dcat:Catalog ------------------------------------------------
  catalog: p("Sub-catalogs", "dcat:catalog", DCAT + "catalog", "link", true),
  record: p("Catalog records", "dcat:record", DCAT + "record", "link", true),
  resource: p("Resources", "dcat:resource", DCAT + "resource", "link", true),
  dataset: p("Datasets", "dcat:dataset", DCAT + "dataset", "link", true),
  service: p("Services", "dcat:service", DCAT + "service", "link", true),
  homepage: p(
    "Homepage",
    "foaf:homepage",
    FOAF + "homepage",
    "link",
    false,
    "A homepage of the resource.",
  ),

  // --- dcat:DataService -------------------------------------------
  endpointURL: p(
    "Endpoint URL",
    "dcat:endpointURL",
    DCAT + "endpointURL",
    "link",
    true,
    "The root location or primary endpoint of the service.",
  ),
  endpointDescription: p(
    "Endpoint description",
    "dcat:endpointDescription",
    DCAT + "endpointDescription",
    "link",
    true,
    "A description of the service end-point, including its operations.",
  ),
  servesDataset: p(
    "Serves dataset",
    "dcat:servesDataset",
    DCAT + "servesDataset",
    "link",
    true,
    "A collection of data the service can distribute.",
  ),

  // --- rdfs -------------------------------------------------------
  label: p("Label", "rdfs:label", RDFS + "label", "lang", true, "A human-readable name."),
  comment: p("Comment", "rdfs:comment", RDFS + "comment", "lang", true, "A human-readable description."),

  // --- ssn / sosa -------------------------------------------------
  // SOSA Sensor / Platform methods expose these as URI lists.
  observes: p(
    "Observes",
    "ssn:observes",
    SSN + "observes",
    "link",
    true,
    "The Property the Sensor is capable of observing.",
  ),
  madeObservation: p(
    "Made observation",
    "sosa:madeObservation",
    SOSA + "madeObservation",
    "link",
    true,
    "Relation between a Sensor and an Observation made by the Sensor.",
  ),
  hosts: p(
    "Hosts",
    "ssn:hosts",
    SSN + "hosts",
    "link",
    true,
    "Relation between a Platform and the Sensors, Actuators, Samplers, and Systems it hosts.",
  ),
  hasSubPlatform: p(
    "Sub-platforms",
    "ssn:hasSubPlatform",
    SSN + "hasSubPlatform",
    "link",
    true,
    "Platforms that are part of this Platform.",
  ),
  isSubPlatformOf: p(
    "Parent platform",
    "ssn:isSubPlatformOf",
    SSN + "isSubPlatformOf",
    "link",
    false,
    "The parent platform that hosts this platform.",
  ),
  hasSubSystem: p(
    "Sub-systems",
    "ssn:hasSubSystem",
    SSN + "hasSubSystem",
    "link",
    true,
    "Systems that are part of this System.",
  ),
  hasDeployment: p(
    "Deployments",
    "ssn:hasDeployment",
    SSN + "hasDeployment",
    "link",
    true,
    "Deployments associated with this System or Platform.",
  ),
  deployedSystem: p(
    "Deployed system",
    "ssn:deployedSystem",
    SSN + "deployedSystem",
    "link",
    false,
    "Relation between a Deployment and the System that has been deployed.",
  ),
  implements: p(
    "Implements",
    "ssn:implements",
    SSN + "implements",
    "link",
    true,
    "Procedure implemented by this System / Sensor.",
  ),
  // SOSA Observation
  madeBySensor: p(
    "Made by sensor",
    "sosa:madeBySensor",
    SOSA + "madeBySensor",
    "link",
    false,
    "The Sensor that made the Observation.",
  ),
  hasFeatureOfInterest: p(
    "Feature of interest",
    "sosa:hasFeatureOfInterest",
    SOSA + "hasFeatureOfInterest",
    "link",
    false,
    "The FeatureOfInterest the Observation is about.",
  ),
  observedProperty: p(
    "Observed property",
    "sosa:observedProperty",
    SOSA + "observedProperty",
    "link",
    false,
    "The Property that was observed.",
  ),
  hasResult: p(
    "Result",
    "sosa:hasResult",
    SOSA + "hasResult",
    "link",
    false,
    "The Result of the Observation.",
  ),
  hasSimpleResult: p(
    "Simple result",
    "sosa:hasSimpleResult",
    SOSA + "hasSimpleResult",
    "text",
    false,
    "A simple literal result value of the Observation.",
  ),
  resultTime: p(
    "Result time",
    "sosa:resultTime",
    SOSA + "resultTime",
    "date",
    false,
    "The result time when the Observation was made.",
  ),
  phenomenonTime: p(
    "Phenomenon time",
    "sosa:phenomenonTime",
    SOSA + "phenomenonTime",
    "date",
    false,
    "The time the Result applies to the FeatureOfInterest.",
  ),
  usedProcedure: p(
    "Used procedure",
    "sosa:usedProcedure",
    SOSA + "usedProcedure",
    "link",
    false,
    "The Procedure used to make the Observation.",
  ),
  wasOriginatedBy: p(
    "Originated by",
    "ssn:wasOriginatedBy",
    SSN + "wasOriginatedBy",
    "link",
    false,
    "The Stimulus that triggered the Observation.",
  ),
  // SSN Property
  isPropertyOf: p(
    "Is property of",
    "ssn:isPropertyOf",
    SSN + "isPropertyOf",
    "link",
    true,
  ),
  isObservedBy: p(
    "Is observed by",
    "sosa:isObservedBy",
    SOSA + "isObservedBy",
    "link",
    true,
  ),
  hasProperty: p(
    "Properties",
    "ssn:hasProperty",
    SSN + "hasProperty",
    "link",
    true,
    "Properties of this FeatureOfInterest.",
  ),
  hasSample: p(
    "Samples",
    "sosa:hasSample",
    SOSA + "hasSample",
    "link",
    true,
    "Samples taken from this FeatureOfInterest.",
  ),
  source: p(
    "Source",
    "dct:source",
    DCT + "source",
    "link",
    true,
    "A related resource from which the described resource is derived (e.g. code or protocol document).",
  ),

  // --- prov-o (additional) ----------------------------------------
  atLocation: p("Location", "prov:atLocation", PROV + "atLocation", "link", false),
  startedAtTime: p("Started at", "prov:startedAtTime", PROV + "startedAtTime", "date", false),
  endedAtTime: p("Ended at", "prov:endedAtTime", PROV + "endedAtTime", "date", false),
  used: p("Used", "prov:used", PROV + "used", "link", true),
  wasInformedBy: p("Informed by", "prov:wasInformedBy", PROV + "wasInformedBy", "link", true),
  wasInfluencedBy: p("Influenced by", "prov:wasInfluencedBy", PROV + "wasInfluencedBy", "link", true),
  actedOnBehalfOf: p("Acted on behalf of", "prov:actedOnBehalfOf", PROV + "actedOnBehalfOf", "link", true),
  wasAttributedTo: p("Attributed to", "prov:wasAttributedTo", PROV + "wasAttributedTo", "link", true),
  wasDerivedFrom: p("Derived from", "prov:wasDerivedFrom", PROV + "wasDerivedFrom", "link", true),
  generatedAtTime: p("Generated at", "prov:generatedAtTime", PROV + "generatedAtTime", "date", false),
  invalidatedAtTime: p("Invalidated at", "prov:invalidatedAtTime", PROV + "invalidatedAtTime", "date", false),
};

/**
 * Lookup helper. Returns the registered metadata, or `undefined` if
 * the key is unknown — callers can then fall back to explicit props.
 */
export function getPredicate(key: string): PredicateMeta | undefined {
  return PREDICATES[key];
}
