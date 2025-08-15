import type { ChartData, ChartOptions } from "chart.js";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import { Chart as ChartComponent } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);
const Chart = () => {
  const data: ChartData<"bar" | "line"> = {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        type: "line",
        label: "Lũy kế",
        data: [28, 18, 40, 66, 33, 27, 20],
        borderColor: "#E1EAFF",
        borderWidth: 3,
        fill: true,
      },
      {
        type: "bar",
        label: "Tổng thu",
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: "#4486D0",
      },
      {
        type: "bar",
        label: "Tổng chi",
        // borderWidth:20,
        hidden: true,
        data: [34, 32, 56, 78, 44, 22, 33],
        backgroundColor: "#9F1E25",
      },
    ],
  };

  const options: ChartOptions<"bar" | "line"> = {
    responsive: true,

    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: false,
        text: "Bar + Line Chart Example",
      },
    },
  };

  return (
    <div className="box box-pacing md:my-5">
      <div className="font-bold mb-4">BIỂU ĐỒ BÁO CÁO CHI PHÍ THÁNG 2</div>
      <ChartComponent type="bar" data={data} options={options} />
    </div>
  );
};

export default Chart;
