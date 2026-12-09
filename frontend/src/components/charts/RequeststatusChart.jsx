import {

    Pie

} from "react-chartjs-2";

import {

    Chart as ChartJS,

    ArcElement,

    Tooltip,

    Legend

} from "chart.js";

ChartJS.register(

    ArcElement,

    Tooltip,

    Legend

);

function RequestStatusChart({

    pending,

    approved,

    rejected

}) {

    const data = {

        labels: [

            "Pending",

            "Approved",

            "Rejected"

        ],

        datasets: [

            {

                data: [

                    pending,

                    approved,

                    rejected

                ],

                backgroundColor: [

                    "#ffc107",

                    "#198754",

                    "#dc3545"

                ]

            }

        ]

    };

    return <Pie data={data} />;

}

export default RequestStatusChart;