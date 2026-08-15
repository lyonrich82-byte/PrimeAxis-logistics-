// ===============================
// PRIMEAXIS MAIN WEBSITE
// ===============================


// MOBILE MENU
function toggleMenu() {

    const nav = document.getElementById("nav");

    if (nav) {
        nav.classList.toggle("active");
    }

}


// ===============================
// SHIPMENT TRACKING
// ===============================

function trackShipment(event) {

    event.preventDefault();

    const input =
        document.getElementById("trackingNumber");

    const result =
        document.getElementById("trackingResult");


    if (!input || !result) {
        return;
    }


    const trackingNumber =
        input.value.trim().toUpperCase();


    if (!trackingNumber) {

        result.innerHTML = `
            <div class="tracking-result">
                Please enter a tracking number.
            </div>
        `;

        return;
    }


    const shipments =
        JSON.parse(
            localStorage.getItem("primeaxisShipments")
        ) || [];


    const shipment =
        shipments.find(function (item) {

            return (
                item.trackingNumber &&
                item.trackingNumber.toUpperCase() ===
                trackingNumber
            );

        });


    if (!shipment) {

        result.innerHTML = `

            <div class="tracking-result">

                <h3>
                    Shipment not found
                </h3>

                <p>
                    We could not find a PrimeAxis
                    shipment with tracking number
                    <strong>${trackingNumber}</strong>.
                </p>

            </div>

        `;

        return;
    }


    // STATUS ORDER

    const statuses = [
        "Shipment Created",
        "Picked Up",
        "In Transit",
        "Arrived at Destination",
        "Delivered"
    ];


    const currentIndex =
        statuses.indexOf(shipment.status);


    // BUILD TIMELINE

    const timeline =
        statuses.map(function (status, index) {

            let symbol = "○";
            let className = "timeline-item";

            let message = "Awaiting update";


            if (index < currentIndex) {

                symbol = "✓";

                className += " active";

                message = "Completed";

            }


            if (index === currentIndex) {

                symbol = "✓";

                className += " active current";

                message = "Current status";

            }


            if (index > currentIndex) {

                symbol = "○";

                message = "Awaiting update";

            }


            return `

                <div class="${className}">

                    <span>
                        ${symbol}
                    </span>

                    <div>

                        <strong>
                            ${status}
                        </strong>

                        <small>
                            ${message}
                        </small>

                    </div>

                </div>

            `;

        }).join("");


    // DISPLAY SHIPMENT

    result.innerHTML = `

        <div class="tracking-result">

            <span class="label">
                PRIMEAXIS SHIPMENT
            </span>


            <h3>
                ${shipment.trackingNumber}
            </h3>


            <div class="tracking-info">

                <div>
                    <strong>Sender</strong>
                    <p>
                        ${shipment.senderName}
                    </p>
                </div>


                <div>
                    <strong>Receiver</strong>
                    <p>
                        ${shipment.receiverName}
                    </p>
                </div>


                <div>
                    <strong>Origin</strong>
                    <p>
                        ${shipment.origin}
                    </p>
                </div>


                <div>
                    <strong>Destination</strong>
                    <p>
                        ${shipment.destination}
                    </p>
                </div>


                <div>
                    <strong>Service</strong>
                    <p>
                        ${shipment.service}
                    </p>
                </div>


                <div>
                    <strong>Current Status</strong>

                    <p class="status">
                        ${shipment.status}
                    </p>

                </div>


                <div>
                    <strong>Current Location</strong>

                    <p>
                        ${shipment.location || shipment.origin}
                    </p>

                </div>
                <div>
    <strong>Estimated Delivery</strong>

    <p>
        ${shipment.estimatedDelivery || "To be confirmed"}
    </p>
</div>


                <div>
                    <strong>Last Updated</strong>

                    <p>
                        ${shipment.lastUpdated || shipment.date}
                    </p>

                </div>

            </div>


            <div class="tracking-timeline">

                ${timeline}

            </div>

        </div>

    `;

}


// ===============================
// CONTACT FORM
// ===============================

function sendMessage(event) {

    event.preventDefault();

    alert(
        "Thank you for contacting PrimeAxis. " +
        "Your message has been received."
    );

}