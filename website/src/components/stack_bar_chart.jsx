import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function SingleStackBar({ data }) {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    const width = 400;
    const height = 1000;
    const margin = { top: 40, right: 20, bottom: 50, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Sort keys by value descending
    const sortedKeys = Object.keys(data).sort((a, b) => data[b] - data[a]);

    const total = d3.sum(Object.values(data));

    // Convert values to percentages
    const percentData = {};
    sortedKeys.forEach(key => {
      percentData[key] = (data[key] / total) * 100;
    });

    const stack = d3.stack().keys(sortedKeys);
    const series = stack([percentData]);

    // Y scale (0–100%)
    const y = d3.scaleLinear()
      .domain([0, 100])
      .range([innerHeight, 0]);

    // X scale (single bar)
    const x = d3.scaleBand()
      .domain(["stack"])
      .range([0, innerWidth])
      .padding(0.4);

    const color = d3.scaleOrdinal()
      .domain(sortedKeys)
      .range(d3.schemeSet2);

    // Tooltip
    const tooltip = d3.select("body")
      .append("div")
      .style("position", "absolute")
      .style("background", "white")
      .style("padding", "6px 10px")
      .style("border", "1px solid #ccc")
      .style("border-radius", "6px")
      .style("pointer-events", "none")
      .style("opacity", 0)
      .style("font-size", "14px");

    // Draw stacked bar
    g.selectAll("g.layer")
      .data(series)
      .join("g")
      .attr("class", "layer")
      .attr("fill", d => color(d.key))
      .selectAll("rect")
      .data(d => d.map(datum => ({ ...datum, key: d.key })))
      .join("rect")
      .attr("x", d => x("stack"))
      .attr("y", d => y(d[1]))
      .attr("height", d => y(d[0]) - y(d[1]))
      .attr("width", x.bandwidth())
      .on("mouseover", (event, d) => {
        tooltip
          .style("opacity", 1)
          .html(`<strong>${d.key}</strong>: ${data[d.key]} (${percentData[d.key].toFixed(1)}%)`);
      })
      .on("mousemove", (event) => {
        tooltip
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY - 20 + "px");
      })
      .on("mouseout", () => tooltip.style("opacity", 0));

    g.selectAll("g.layer")
      .selectAll("text")
      .data(d => d.map(datum => ({ ...datum, key: d.key })))
      .join("text")
      .attr("x", x("stack") + x.bandwidth() / 2)
      .attr("y", d => y(d[0]) - (y(d[0]) - y(d[1])) / 2)
      .attr("text-anchor", "middle")
      .attr("fill", "#fff")
      .style("font-size", "14px")
      .style("pointer-events", "none")
      .text(d => `${d.key}`);

    // Y Axis in percentages
    g.append("g")
      .call(d3.axisLeft(y).ticks(5).tickFormat(d => d + "%"));


    return () => tooltip.remove();
  }, [data]);

  return (
    <svg
      ref={ref}
      width={400}
      height={1000}
      style={{ fontFamily: "sans-serif" }}
    />
  );
}
