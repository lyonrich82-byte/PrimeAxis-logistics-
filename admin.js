document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("shipmentForm");

    if (!form) return;


    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const trackingNumber =
            "PAX-" +
            Math.floor(100000 + Math.random() * 900000);


        const shipment = {

            trackingNumber: trackingNumber,

            senderName:
                document.getElementById("senderName").value,

            senderPhone:
                document.getElementById("senderPhone").value,

            senderAddress:
                document.getElementById("senderAddress").value,

            receiverName:
                document.getElementById("receiverName").value,

            receiverPhone:
                document.getElementById("receiverPhone").value,

            receiverAddress:
                document.getElementById("receiverAddress").value,

            packageDescription:
                document.getElementById("packageDescription").value,

            packageWeight:
                document.getElementById("packageWeight").value,

            origin:
                document.getElementById("origin").value,

            destination:
    document.getElementById("destination").value,

estimatedDelivery:
    document.getElementById("estimatedDelivery").value,

service:
    document.getElementById("shippingService").value,
          
            status: "Shipment Created",

            location:
                document.getElementById("origin").value,


            date:
                new Date().toLocaleString(),

            lastUpdated:
                new Date().toLocaleString()

        };


        let shipments =
            JSON.parse(
                localStorage.getItem("primeaxisShipments")
            ) || [];


        shipments.push(shipment);


        localStorage.setItem(
            "primeaxisShipments",
            JSON.stringify(shipments)
        );


        document.getElementById(
            "shipmentCreated"
        ).innerHTML = `

            <div class="created-shipment">

                <span class="label">
                    SHIPMENT CREATED
                </span>

                <h3>
                    ${trackingNumber}
                </h3>

                <p>
                    Shipment successfully created.
                </p>

            </div>

        `;


        form.reset();


        document.getElementById("origin").value =
            "London, United Kingdom";


        displayShipments();

        updateStats();

    });


    function displayShipments() {

        const container =
            document.getElementById("shipmentList");

        const shipments =
            JSON.parse(
                localStorage.getItem("primeaxisShipments")
            ) || [];


        if (shipments.length === 0) {

            container.innerHTML = `
                <div class="empty-state">
                    No shipments created yet.
                </div>
            `;

            return;
        }


        container.innerHTML =
            shipments.map(function (shipment, index) {

                return `

                    <div class="shipment-record">

                        <div>

                            <strong>
                                ${shipment.trackingNumber}
                            </strong>

                            <span>
                                ${shipment.senderName}
                                →
                                ${shipment.receiverName}
                            </span>

                            <small>
                                ${shipment.origin}
                                →
                                ${shipment.destination}
                            </small>

                        </div>


                        <div>

                            <span class="admin-status">
                                ${shipment.status}
                            </span>


                            <select
                                class="status-select"
                                onchange="updateShipmentStatus(${index}, this.value)"
                            >

                                <option value="Shipment Created"
                                    ${shipment.status === "Shipment Created" ? "selected" : ""}>
                                    Shipment Created
                                </option>

                                <option value="Picked Up"
                                    ${shipment.status === "Picked Up" ? "selected" : ""}>
                                    Picked Up
                                </option>

                                <option value="In Transit"
                                    ${shipment.status === "In Transit" ? "selected" : ""}>
                                    In Transit
                                </option>

                                <option value="Arrived at Destination"
                                    ${shipment.status === "Arrived at Destination" ? "selected" : ""}>
                                    Arrived at Destination
                                </option>

                                <option value="Delivered"
                                    ${shipment.status === "Delivered" ? "selected" : ""}>
                                    Delivered
                                </option>

                            </select>

                        </div>

                    </div>

                `;

            }).join("");

    }


    window.updateShipmentStatus =
        function (index, newStatus) {

            let shipments =
                JSON.parse(
                    localStorage.getItem(
                        "primeaxisShipments"
                    )
                ) || [];


            if (!shipments[index]) return;


            shipments[index].status =
                newStatus;


            shipments[index].lastUpdated =
                new Date().toLocaleString();


            if (newStatus === "Picked Up") {

                shipments[index].location =
                    "London, United Kingdom";

            }


            if (newStatus === "In Transit") {

                shipments[index].location =
                    "In Transit";

            }


            if (
                newStatus ===
                "Arrived at Destination"
            ) {

                shipments[index].location =
                    shipments[index].destination;

            }


            if (newStatus === "Delivered") {

                shipments[index].location =
                    shipments[index].destination;

                shipments[index].estimatedDelivery =
                    "Delivered";

            }


            localStorage.setItem(
                "primeaxisShipments",
                JSON.stringify(shipments)
            );


            displayShipments();

            updateStats();

        };


    function updateStats() {

        const shipments =
            JSON.parse(
                localStorage.getItem(
                    "primeaxisShipments"
                )
            ) || [];


        document.getElementById(
            "totalShipments"
        ).textContent =
            shipments.length;


        document.getElementById(
            "transitShipments"
        ).textContent =
            shipments.filter(function (shipment) {

                return shipment.status ===
                    "In Transit";

            }).length;


        document.getElementById(
            "deliveredShipments"
        ).textContent =
            shipments.filter(function (shipment) {

                return shipment.status ===
                    "Delivered";

            }).length;

    }


    displayShipments();

    updateStats();

});