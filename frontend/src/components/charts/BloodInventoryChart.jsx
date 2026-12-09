import {
    Bar
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function BloodInventoryChart({ inventory }) {

    const data = {

        labels:

            inventory.map(

                item => item.bloodGroup

            ),

        datasets: [

            {

                label: "Blood Units",

                data:

                    inventory.map(

                        item => item.unitsAvailable

                    ),

                backgroundColor: [

                    "#dc3545",

                    "#198754",

                    "#0d6efd",

                    "#ffc107",

                    "#6610f2",

                    "#20c997",

                    "#fd7e14",

                    "#6c757d"

                ]

            }

        ]

    };

    return <Bar data={data} />;

}

export default BloodInventoryChart;