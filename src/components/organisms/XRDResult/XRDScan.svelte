<script lang="ts">
  import LineChart from "$lib/components/organisms/Chart/LineChart.svelte";
  import { CXRDScan } from "./XRDModel";
  import CollapsibleSection from "$lib/components/molecules/Collapsible/Collapsible.svelte";

  export let scan: CXRDScan;

  function parseXRDML(intensityArray, start, end) {
    const step = (end - start) / (intensityArray.length - 1);
    return intensityArray.map((intensity, i) => ({
      x: +(start + i * step).toFixed(2),
      y: parseFloat(intensity),
    }));
  }

  console.log("Datapoints: ", scan["datapoints"][0]["positions"][0]["startPosition"][0])
</script>

<div class="columns-1 border-2 p-1 m-1">
  <LineChart title="XRD" data={parseXRDML(scan["datapoints"][0]["counts"][0]["_"].split(" "), parseFloat(scan["datapoints"][0]["positions"][0]["startPosition"][0]), parseFloat(scan["datapoints"][0]["positions"][0]["endPosition"][0]))} />
</div>

<CollapsibleSection>
  <h2 slot="header">Scan:</h2>
  <div slot="body" class="columns-1 border-2 p-1 m-1">
    <p><span>Mode:</span>{scan.attributes.mode}</p>
    <p><span>Status:</span>{scan.attributes.status}</p>
  </div>
</CollapsibleSection>
<CollapsibleSection>
  <h3 slot="header">Header:</h3>
  <div slot="body" class="columns-1 border-2 p-1 m-1">
    <p><span>Start Time:</span>{scan.header[0].startTimeStamp}</p>
    <p><span>End Time:</span>{scan.header[0].endTimeStamp}</p>
    <p><span>Author:</span>{scan.header[0].author[0].name}</p>
    <p><span>Source:</span>{scan.header[0].source[0].applicationSoftware[0]["_"]}</p>
  </div>
</CollapsibleSection>

<style>
</style>
