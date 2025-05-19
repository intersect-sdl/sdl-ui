export class CXRDEntry {
	entry: Array<string> | undefined = undefined;

	constructor(obj: any) {
		this.entry = obj;
	}
}

export class CXRDComment {
	attributes!: object;
	entries!: Array<string>;

	constructor(obj: any) {
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if (obj['entry']) {
			this.entries = obj['entry'];
		}
	}
}

export class CXRDSample {
	attributes!: object;
	id!: string;
	name!: string;
	preparedBy!: string;

	constructor(obj: any) {
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if (obj['id']) {
			this.id = obj['id'];
		}
		if (obj['name']) {
			this.name = obj['name'];
		}
		if (obj['preparedBy']) {
			this.preparedBy = obj['preparedBy'];
		}
	}
}

export class CXRDScan {
	attributes!: object;
	header!: object;
	datapoints!: Array<any>;

	constructor(obj: any) {
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if (obj['header']) {
			this.header = obj['header'];
		}
		if (obj['dataPoints']) {
			this.datapoints = obj['dataPoints'];
		}
	}
}

export class CXRDfilter {
	attributes!: object;
	material!: Array<string>;
	thickness!: Array<CXRDUnit>;

	constructor(obj: any) {
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if ('material' in obj) {
			if (!this.material) {
				this.material = Array(0);
			}
			for (const item of obj['material']) {
				this.material.push(item);
			}
		}
		if ('thickness' in obj) {
			if (!this.thickness) {
				this.thickness = Array(0);
			}
			for (const item of obj['thickness']) {
				this.thickness.push(new CXRDUnit(item));
			}
		}
	}
}

export class CXRDsollerSlit {
	attributes!: object;
	opening!: Array<CXRDUnit>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('opening' in obj) {
			if (!this.opening) {
				this.opening = Array(0);
			}
			for (const item of obj['opening']) {
				this.opening.push(new CXRDUnit(item));
			}
		}
	}
}

export class CXRDUnit {
	attributes!: object;
	value!: object;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('_' in obj) {
			this.value = obj['_'];
		}
	}
}

export class CXRDrange {
	attributes!: object;
	lowerLevel!: Array<string>;
	upperLevel!: Array<string>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('lowerLevel' in obj) {
			if (!this.lowerLevel) {
				this.lowerLevel = Array<string>(0);
			}
			this.lowerLevel = obj['lowerLevel'];
		}
		if ('upperLevel' in obj) {
			if (!this.upperLevel) {
				this.upperLevel = Array<string>(0);
			}
			this.upperLevel = obj['upperLevel'];
		}
	}
}

export class CXRDdetector {
	attributes!: object;
	activeLength!: Array<CXRDUnit>;
	mode!: Array<string>;
	phd!: Array<CXRDrange>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('activeLength' in obj) {
			if (!this.activeLength) {
				this.activeLength = Array<CXRDUnit>(0);
			}
			for (const unit of obj['activeLength']) {
				this.activeLength.push(new CXRDUnit(unit));
			}
			if ('mode' in obj) {
				if (!this.mode) {
					this.mode = Array<string>(0);
				}
				for (const m of obj['mode']) {
					this.mode.push(m);
				}
			}
			if ('phd' in obj) {
				if (!this.phd) {
					this.phd = Array<CXRDrange>(0);
				}
				for (const phd of obj['phd']) {
					this.phd.push(new CXRDrange(phd));
				}
			}
		}
	}
}

export class CXRDantiScatterSlit {
	attributes!: object;
	height!: Array<CXRDUnit>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('height' in obj) {
			if (!this.height) {
				this.height = Array<CXRDUnit>(0);
			}
			for (const unit of obj['height']) {
				this.height.push(new CXRDUnit(unit));
			}
		}
	}
}

export class CXRDusedWavelength {
	attributes!: object;
	kAlpha1!: Array<object>;
	kAlpha2!: Array<object>;
	kBeta!: Array<object>;
	ratioKAlpha2KAlpha1!: Array<object>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('kAlpha1' in obj) {
			if (!this.kAlpha1) {
				this.kAlpha1 = Array<object>(0);
			}
			for (const ka of obj['kAlpha1']) {
				this.kAlpha1.push(ka);
			}
		}
		if ('kAlpha2' in obj) {
			if (!this.kAlpha2) {
				this.kAlpha2 = Array<object>(0);
			}
			for (const ka of obj['kAlpha2']) {
				this.kAlpha2.push(ka);
			}
		}
		if ('kBeta' in obj) {
			if (!this.kBeta) {
				this.kBeta = Array<object>(0);
			}
			for (const ka of obj['kBeta']) {
				this.kBeta.push(ka);
			}
		}
		if ('ratioKAlpha2KAlpha1' in obj) {
			if (!this.ratioKAlpha2KAlpha1) {
				this.ratioKAlpha2KAlpha1 = Array<object>(0);
			}
			for (const ka of obj['ratioKAlpha2KAlpha1']) {
				this.ratioKAlpha2KAlpha1.push(ka);
			}
		}
	}
}

// Class to represent the diffracted beam path for a measurement
export class CXRDdiffractedBeamPath {
	antiScatterSlit!: Array<CXRDantiScatterSlit>;
	detector!: Array<CXRDdetector>;
	filter!: Array<CXRDfilter>;
	radius!: Array<CXRDUnit>;
	sollerSlit!: Array<CXRDsollerSlit>;

	constructor(obj: any) {
		if ('antiScatterSlit' in obj) {
			if (!this.antiScatterSlit) {
				this.antiScatterSlit = Array<CXRDantiScatterSlit>(0);
			}
			for (const item of obj['antiScatterSlit']) {
				this.antiScatterSlit.push(new CXRDantiScatterSlit(item));
			}
		}
		if ('detector' in obj) {
			if (!this.detector) {
				this.detector = Array<CXRDdetector>(0);
			}
			for (const detector of obj['detector']) {
				this.detector.push(new CXRDdetector(detector));
			}
		}
		if ('filter' in obj) {
			if (!this.filter) {
				this.filter = Array<CXRDfilter>(0);
			}
			for (const filter of obj['filter']) {
				this.filter.push(new CXRDfilter(filter));
			}
		}
		if ('radius' in obj) {
			if (!this.radius) {
				this.radius = Array<CXRDUnit>(0);
			}
			for (const radius of obj['radius']) {
				this.radius.push(new CXRDUnit(radius));
			}
		}
		if ('sollerSlit' in obj) {
			if (!this.sollerSlit) {
				this.sollerSlit = Array<CXRDsollerSlit>(0);
			}
			for (const item of obj['sollerSlit']) {
				this.sollerSlit.push(new CXRDsollerSlit(item));
			}
		}
	}
}

export class CXRDdivergenceSlit {
	attributes!: object;
	distanceToSample!: Array<CXRDUnit>;
	height!: Array<CXRDUnit>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('distanceToSample' in obj) {
			if (!this.distanceToSample) {
				this.distanceToSample = Array<CXRDUnit>(0);
			}
			for (const item of obj['height']) {
				this.distanceToSample.push(new CXRDUnit(item));
			}
		}
		if ('height' in obj) {
			if (!this.height) {
				this.height = Array<CXRDUnit>(0);
			}
			for (const item of obj['height']) {
				this.height.push(new CXRDUnit(item));
			}
		}
	}
}

export class CXRDmask {
	attributes!: object;
	width!: Array<CXRDUnit>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('width' in obj) {
			if (!this.width) {
				this.width = Array<CXRDUnit>(0);
			}
			for (const item of obj['width']) {
				this.width.push(new CXRDUnit(item));
			}
		}
	}
}

export class CXRDincidentBeamPath {
	divergenceSlit!: Array<CXRDdivergenceSlit>;
	filter!: Array<CXRDfilter>;
	mask!: Array<CXRDmask>;
	radius!: Array<CXRDUnit>;
	sollerSlit!: Array<CXRDsollerSlit>;
	xRayTube!: Array<CXRDXRayTube>;

	constructor(obj: any) {
		if ('divergenceSlit' in obj) {
			if (!this.divergenceSlit) {
				this.divergenceSlit = Array<CXRDdivergenceSlit>(0);
			}
			for (const item of obj['divergenceSlit']) {
				this.divergenceSlit.push(new CXRDdivergenceSlit(item));
			}
		}
		if ('filter' in obj) {
			if (!this.filter) {
				this.filter = Array<CXRDfilter>(0);
			}
			for (const item of obj['filter']) {
				this.filter.push(new CXRDfilter(item));
			}
		}
		if ('mask' in obj) {
			if (!this.mask) {
				this.mask = Array<CXRDmask>(0);
			}
			for (const item of obj['mask']) {
				this.mask.push(new CXRDmask(item));
			}
		}
		if ('radius' in obj) {
			if (!this.radius) {
				this.radius = Array<CXRDUnit>(0);
			}
			for (const item of obj['radius']) {
				this.radius.push(new CXRDUnit(item));
			}
		}
		if ('sollerSlit' in obj) {
			if (!this.sollerSlit) {
				this.sollerSlit = Array<CXRDsollerSlit>(0);
			}
			for (const item of obj['sollerSlit']) {
				this.sollerSlit.push(new CXRDsollerSlit(item));
			}
		}
		if ('xRayTube' in obj) {
			if (!this.xRayTube) {
				this.xRayTube = Array<CXRDXRayTube>(0);
			}
			for (const item of obj['xRayTube']) {
				this.xRayTube.push(new CXRDXRayTube(item));
			}
		}
	}
}

class CXRDsampleMovement {
	attributes!: object;
	spinnerRevolutionTime!: Array<object>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('spinnerRevolutionTime' in obj) {
			if (!this.spinnerRevolutionTime) {
				this.spinnerRevolutionTime = Array<object>(0);
			}
			for (const s of obj['spinnerRevolutionTime']) {
				this.spinnerRevolutionTime.push(s);
			}
		}
	}
}

export class CXRDMeasurement {
	attributes!: object;
	diffractedBeamPath!: Array<CXRDdiffractedBeamPath>;
	incidentBeamPath!: Array<CXRDincidentBeamPath>;
	sampleMovement!: Array<CXRDsampleMovement>;
	scans!: Array<CXRDScan>;
	usedWavelength!: Array<any>;

	constructor(obj: any) {
		if ('$' in obj) {
			this.attributes = obj['$'];
		}
		if ('scan' in obj) {
			if (!this.scans) {
				this.scans = Array<CXRDScan>(0);
			}
			for (const scan of obj['scan']) {
				this.scans.push(new CXRDScan(scan));
			}
		}
		if ('diffractedBeamPath' in obj) {
			if (!this.diffractedBeamPath) {
				this.diffractedBeamPath = Array<CXRDdiffractedBeamPath>(0);
			}
			for (const path of obj['diffractedBeamPath']) {
				this.diffractedBeamPath.push(new CXRDdiffractedBeamPath(path));
			}
		}
		if ('incidentBeamPath' in obj) {
			if (!this.incidentBeamPath) {
				this.incidentBeamPath = Array<CXRDincidentBeamPath>(0);
			}
			for (const path of obj['incidentBeamPath']) {
				this.incidentBeamPath.push(new CXRDincidentBeamPath(path));
			}
		}
		if ('sampleMovement' in obj) {
			if (!this.sampleMovement) {
				this.sampleMovement = Array<CXRDsampleMovement>(0);
			}
			for (const sm of obj['sampleMovement']) {
				this.sampleMovement.push(new CXRDsampleMovement(sm));
			}
		}
		if ('usedWavelength' in obj) {
			if (!this.usedWavelength) {
				this.usedWavelength = Array<CXRDusedWavelength>(0);
			}
			for (const path of obj['usedWavelength']) {
				this.usedWavelength.push(new CXRDusedWavelength(path));
			}
		}
	}
}

export class CXRDMeasurements {
	attributes!: object;
	comments!: Array<CXRDComment>;
	samples!: Array<CXRDSample>;
	measurements!: Array<CXRDMeasurement>;

	constructor(obj: any) {
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if (obj['comment']) {
			if (!this.comments) {
				this.comments = Array<CXRDComment>(0);
			}

			for (const comment of obj['comment']) {
				this.comments.push(new CXRDComment(comment));
			}
		}
		if (obj['sample']) {
			if (!this.samples) {
				this.samples = Array<CXRDSample>(0);
			}
			for (const sample of obj['sample']) {
				this.samples.push(new CXRDSample(sample));
			}
		}
		if (obj['xrdMeasurement']) {
			if (!this.measurements) {
				this.measurements = Array<CXRDMeasurement>(0);
			}
			for (const measurement of obj['xrdMeasurement']) {
				this.measurements.push(new CXRDMeasurement(measurement));
			}
		}
	}
}

export class CXRDXRayTubeFocus {
	attributes!: object;
	length!: Array<CXRDUnit>;
	width!: Array<CXRDUnit>;
	takeOfAngle!: Array<CXRDUnit>;
	
	constructor(obj: any) {
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if (obj['length']) {
			if (!this.length) {
				this.length = Array<CXRDUnit>(0);
			}

			for (const _length of obj['length']) {
				this.length.push(new CXRDUnit(_length));
			}
		}
		if (obj['width']) {
			if (!this.width) {
				this.width = Array<CXRDUnit>(0);
			}
			for (const width of obj['width']) {
				this.width.push(new CXRDUnit(width));
			}
		}
		if (obj['takeOfAngle']) {
			if (!this.takeOfAngle) {
				this.takeOfAngle = Array<CXRDUnit>(0);
			}
			for (const takeOfAngle of obj['takeOfAngle']) {
				this.takeOfAngle.push(new CXRDUnit(takeOfAngle));
			}
		}
	}
}

export class CXRDXRayTube {
	attributes!: object;
	tension!: Array<CXRDUnit>;
	current!: Array<CXRDUnit>;
	anodeMaterial!: string;
	focus!: Array<CXRDXRayTubeFocus>;

	constructor(obj: any) {
		console.log('tension', obj);
		if (obj['$']) {
			this.attributes = obj['$'];
		}
		if ('tension' in obj) {
			if (!this.tension) {
				this.tension = Array<CXRDUnit>(0);
			}
			for (const item of obj['tension']) {
				console.log("tensoin", item)
				this.tension.push(new CXRDUnit(item));
			}
		}
		if ('current' in obj) {
			if (!this.current) {
				this.current = Array<CXRDUnit>(0);
			}
			for (const item of obj['current']) {
				this.current.push(new CXRDUnit(item));
			}
		}
		if (obj['anodeMaterial']) {
			this.anodeMaterial = obj['anodeMaterial'];
		}
	}
}