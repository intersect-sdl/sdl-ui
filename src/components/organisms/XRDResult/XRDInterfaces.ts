export interface ICXRDEntry {
	entry: Array<string> | undefined;
}

export interface ICXRDComment {
	attributes: object;
	entries: Array<string>;
}

export interface ICXRDSample {
	attributes: object;
	id: string;
	name: string;
	preparedBy: string;
}

export interface ICXRDScan {
	attributes: object;
	header: object;
	datapoints: Array<any>;
}

export interface ICXRDfilter {
	attributes: object;
	material: Array<string>;
	thickness: Array<ICXRDUnit>;
}

export interface ICXRDsollerSlit {
	attributes: object;
	opening: Array<ICXRDUnit>;
}

export interface ICXRDUnit {
	attributes: object;
	value: object;
}

export interface ICXRDrange {
	attributes: object;
	lowerLevel: Array<string>;
	upperLevel: Array<string>;
}

export interface ICXRDdetector {
	attributes: object;
	activeLength: Array<ICXRDUnit>;
	mode: Array<string>;
	phd: Array<ICXRDrange>;
}

export interface ICXRDantiScatterSlit {
	attributes: object;
	height: Array<ICXRDUnit>;
}

export interface ICXRDusedWavelength {
	attributes: object;
	kAlpha1: Array<object>;
	kAlpha2: Array<object>;
	kBeta: Array<object>;
	ratioKAlpha2KAlpha1: Array<object>;
}

// interface to represent the diffracted beam path for a measurement
export interface ICXRDdiffractedBeamPath {
	antiScatterSlit: Array<ICXRDantiScatterSlit>;
	detector: Array<ICXRDdetector>;
	filter: Array<ICXRDfilter>;
	radius: Array<ICXRDUnit>;
	sollerSlit: Array<ICXRDsollerSlit>;
}

export interface ICXRDdivergenceSlit {
	attributes: object;
	distanceToSample: Array<ICXRDUnit>;
	height: Array<ICXRDUnit>;
}

export interface ICXRDmask {
	attributes: object;
	width: Array<ICXRDUnit>;
}

export interface ICXRDincidentBeamPath {
	divergenceSlit: Array<ICXRDdivergenceSlit>;
	filter: Array<object>;
	mask: Array<ICXRDmask>;
	radius: Array<ICXRDUnit>;
	sollerSlit: Array<ICXRDsollerSlit>;
	xRayTube: Array<ICXRDXRayTube>;
}

interface ICXRDsampleMovement {
	attributes: object;
	spinnerRevolutionTime: Array<object>;
}

export interface ICXRDMeasurement {
	attributes: object;
	diffractedBeamPath: Array<ICXRDdiffractedBeamPath>;
	incidentBeamPath: Array<ICXRDincidentBeamPath>;
	sampleMovement: Array<ICXRDsampleMovement>;
	scans: Array<ICXRDScan>;
	usedWavelength: Array<any>;
}

export interface ICXRDMeasurements {
	attributes: object;
	comments: Array<ICXRDComment>;
	samples: Array<ICXRDSample>;
	measurements: Array<ICXRDMeasurement>;
}

export interface ICXRDXRayTubeFocus {
	attributes: object;
	length: Array<ICXRDUnit>;
	width: Array<ICXRDUnit>;
	takeOfAngle: Array<ICXRDUnit>;
}

export interface ICXRDXRayTube {
	attributes: object;
	tension: Array<ICXRDUnit>;
	current: Array<ICXRDUnit>;
	anodeMaterial: string;
	focus: Array<ICXRDXRayTubeFocus>;
}