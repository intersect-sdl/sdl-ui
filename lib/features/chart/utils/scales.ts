import { scaleBand, scaleLinear } from "d3";

export function createXScale(data: { name: string }[], width: number, margin: any) {
  return scaleBand()
    .domain(data.map((d) => d.name))
    .range([margin.left, width - margin.right])
    .padding(0.1);
}

export function createYScale(data: { value: number }[], height: number, margin: any) {
  return scaleLinear()
    .domain([0, Math.max(...data.map((d) => d.value))])
    .nice()
    .range([height - margin.bottom, margin.top]);
}
