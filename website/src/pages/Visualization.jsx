import { useEffect, useState } from "react";
import BarChart from "../components/bar_chart";
import PieChart from "../components/pie_chart";
import SingleStackBar from "../components/stack_bar_chart";
import { fetchGenreCounts, fetchGenreOrigin, fetchConcertInstrumentation } from "../services/api";
import { autoType } from "d3";

export default function Visualization() {
  const [genreData, setGenreData] = useState([]);
  const [originData, setOriginData] = useState([]);
  const [instrumentData, setInstrumentData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGenreData() {
      setLoading(true);
      try {
        const data = await fetchGenreCounts();
        setGenreData(data);
      } catch (err) {
        console.log("Error fetching genre data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchGenreData();
  }, []);

  useEffect(() => {
    async function fetchGenreData() {
      setLoading(true);
      try {
        const data = await fetchGenreOrigin();
        setOriginData(data);
      } catch (err) {
        console.log("Error fetching genre data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchGenreData();
  }, []);

  useEffect(() => {
    async function fetchInstrumentData() {
      setLoading(true);
      try {
        const data = await fetchConcertInstrumentation();
        setInstrumentData(data);
      } catch (err) {
        console.log("Error fetching instrumentation data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchInstrumentData();
  }, []);

  if (loading) return <h2>Loading charts...</h2>;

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
      <h1>Genre Type Bar Chart</h1>
      <BarChart data={genreData} />
      <h1 class="p-5">Genre Origin Pie Chart</h1>
      <PieChart data={originData} />
      <h1 class="p-5">Concert Instrumentation Stack Bar Chart</h1>
      <SingleStackBar data={instrumentData} />
      
    </div>
  );
}
