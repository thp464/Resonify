import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function BarChart({ data }) {
  const ref = useRef();

  useEffect(() => {
    const barWidth = 40;
    const svgWidth = Math.max(data.length * barWidth, 800);
    const svgHeight = 500;

    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    const margin = { top: 30, right: 20, bottom: 60, left: 60 };

    const x = d3
      .scaleBand()
      .domain(data.map(d => d.name))
      .range([margin.left, svgWidth - margin.right])
      .padding(0.2);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, d => d.value)])
      .nice()
      .range([svgHeight - margin.bottom, margin.top]);

    // Draw bars
    svg
      .append("g")
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("class", "bar")
      .attr("x", d => x(d.name))
      .attr("y", svgHeight - margin.bottom)
      .attr("height", 0)
      .attr("width", x.bandwidth())
      .attr("fill", "steelblue")
      .transition()
      .duration(800)
      .attr("y", d => y(d.value))
      .attr("height", d => y(0) - y(d.value));

    // X axis
    svg
      .append("g")
      .attr("transform", `translate(0,${svgHeight - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-45)")
      .style("text-anchor", "end");

    // Y axis
    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));
  }, [data]);

  return (
    <div style={{ overflowX: "auto", width: "100%" }}>
      <svg ref={ref} width={Math.max(data.length * 40, 800)} height={550} style={{ fontFamily: "sans-serif" }} />
    </div>
  );
}
