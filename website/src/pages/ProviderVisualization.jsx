import { useEffect, useState } from "react";
import BarChart from "../components/bar_chart";
import PieChart from "../components/pie_chart";
import SingleStackBar from "../components/stack_bar_chart";
import { fetchCrimeType, fetchSeverityLevels, fetchStatusTypes } from "../services/api";
import { autoType } from "d3";

export default function Visualization() {
  const [crimeData, setCrimeData] = useState([]);
  const [severityData, setSeverityData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(true);
  const [loading3, setLoading3] = useState(true);
  useEffect(() => {
    async function fetchStatusData() {
      setLoading(true);
      try {
        const data = await fetchStatusTypes();
        setStatusData(data);
      } catch (err) {
        console.log("Error fetching genre data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStatusData();
  }, []);

  useEffect(() => {
    async function fetchSeverityData() {
      setLoading2(true);
      try {
        const data = await fetchSeverityLevels();
        setSeverityData(data);
      } catch (err) {
        console.log("Error fetching genre data:", err);
      } finally {
        setLoading2(false);
      }
    }
    fetchSeverityData();
  }, []);

  useEffect(() => {
    async function fetchCrimeData() {
      setLoading3(true);
      try {
        const data = await fetchCrimeType();
        setCrimeData(data);
      } catch (err) {
        console.log("Error fetching instrumentation data:", err);
      } finally {
        setLoading3(false);
      }
    }
    fetchCrimeData();
  }, []);

  if (loading || loading2 || loading3) return <h2>Loading charts...</h2>;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        padding: "20px",
      }}
    >
      <h1>Access Type Pie Chart</h1>
      <PieChart data={statusData} />
      <h1 class="p-5">Severity Level Bar Chart</h1>
      <BarChart data={severityData} />
      <h1 class="p-5">Crime Type Stack Bar Chart</h1>
      <SingleStackBar data={crimeData} />
      
    </div>
  );
}
