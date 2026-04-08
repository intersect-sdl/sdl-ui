import { axisBottom, axisLeft, select } from "d3";

export function drawXAxis(svg: SVGSVGElement, xScale: any, height: number, margin: any) {
  select(svg)
    .append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(axisBottom(xScale));
}

export function drawYAxis(svg: SVGSVGElement, yScale: any, margin: any) {
  select(svg).append("g").attr("transform", `translate(${margin.left},0)`).call(axisLeft(yScale));
}
