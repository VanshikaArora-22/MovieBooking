import React, { useState } from "react";

function SeatSelection() {

    const [selectedSeats, setSelectedSeats] = useState([]);

    const categories = [
        {
            name: "Premium",
            price: 700,
            seats: ["A1", "A2", "A3", "A4", "A5", "A6"]
        },
        {
            name: "Regular",
            price: 500,
            seats: ["B1", "B2", "B3", "B4", "B5", "B6"]
        }
    ];

    // Handle seat selection
    const handleSeatSelection = (seat, price) => {

        const exists = selectedSeats.find(
            (item) => item.seat === seat
        );

        if (exists) {
            setSelectedSeats(
                selectedSeats.filter(
                    (item) => item.seat !== seat
                )
            );
        } else {
            setSelectedSeats([
                ...selectedSeats,
                { seat, price }
            ]);
        }
    };

    // Calculate total amount
    const totalAmount = selectedSeats.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <div className="seat-section">

            <h1>Select Your Seats</h1>

            <div className="screen">
                SCREEN
            </div>

            {categories.map((category) => (

                <div className="category" key={category.name}>

                    <div className="category-header">
                        <h2>{category.name} Seats</h2>
                        <p>₹{category.price} per seat</p>
                    </div>

                    <div className="seats">

                        {category.seats.map((seat) => (

                            <label
                                key={seat}
                                className={`seat ${
                                    selectedSeats.some(
                                        (item) => item.seat === seat
                                    ) ? "selected" : ""
                                }`}
                            >

                                <input
                                    type="checkbox"
                                    checked={selectedSeats.some(
                                        (item) => item.seat === seat
                                    )}
                                    onChange={() =>
                                        handleSeatSelection(
                                            seat,
                                            category.price
                                        )
                                    }
                                />

                                {seat}

                            </label>

                        ))}

                    </div>

                </div>

            ))}

            {/* Booking Summary */}

            {selectedSeats.length > 0 && (

                <div className="summary">

                    <h2>Booking Summary</h2>

                    <p>
                        Selected Seats:{" "}
                        {selectedSeats.map(
                            (item) => item.seat
                        ).join(", ")}
                    </p>

                    <p>
                        Total Seats: {selectedSeats.length}
                    </p>

                    <h2>
                        Total Amount: ₹{totalAmount}
                    </h2>

                    <button
                        className="book-btn"
                        onClick={() =>
                            alert("Booking Confirmed!")
                        }
                    >
                        Proceed to Payment →
                    </button>

                </div>

            )}

        </div>
    );
}

export default SeatSelection;