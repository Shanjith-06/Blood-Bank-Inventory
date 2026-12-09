function BloodStockCard({ inventory }) {

    return (

        <div className="card shadow mt-4">

            <div className="card-header bg-danger text-white">

                Blood Stock Details

            </div>

            <div className="card-body">

                {

                    inventory.map(item => (

                        <div
                            key={item.id}
                            className="mb-3"
                        >

                            <div className="d-flex justify-content-between">

                                <strong>

                                    {item.bloodGroup}

                                </strong>

                                <span>

                                    {item.unitsAvailable} Units

                                </span>

                            </div>

                            <div className="progress">

                                <div
                                    className={`progress-bar ${
                                        item.unitsAvailable < 10
                                            ? "bg-danger"
                                            : item.unitsAvailable < 20
                                            ? "bg-warning"
                                            : "bg-success"
                                    }`}
                                    style={{
                                        width: `${Math.min(item.unitsAvailable, 50) * 2}%`
                                    }}
                                >

                                    {item.unitsAvailable}

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default BloodStockCard;