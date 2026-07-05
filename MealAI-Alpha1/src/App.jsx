import { useState, useEffect } from "react";

function App() {
  const [view, setView] = useState("calendar");
  const [selectedDate, setSelectedDate] = useState(null);

  const [selectedMonth, setSelectedMonth] = useState("July");

  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");

  const [savedMeals, setSavedMeals] = useState({});

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  useEffect(() => {
    const meals =
      JSON.parse(localStorage.getItem("mealCalendar")) || {};
    setSavedMeals(meals);
  }, []);

  function openDay(day) {
    setSelectedDate(day);

    const meals =
      JSON.parse(localStorage.getItem("mealCalendar")) || {};

    const key = `${selectedMonth}-${day}`;
    const mealData = meals[key];

    if (mealData) {
      setBreakfast(mealData.breakfast);
      setLunch(mealData.lunch);
      setDinner(mealData.dinner);
    } else {
      setBreakfast("");
      setLunch("");
      setDinner("");
    }

    setView("meal");
  }

  function saveMeals() {
    const meals =
      JSON.parse(localStorage.getItem("mealCalendar")) || {};

    const key = `${selectedMonth}-${selectedDate}`;

    meals[key] = {
      breakfast,
      lunch,
      dinner,
    };

    localStorage.setItem(
      "mealCalendar",
      JSON.stringify(meals)
    );

    setSavedMeals(meals);

    alert(
      `Meals saved for ${selectedMonth} ${selectedDate}`
    );
   }

   function startListening(field) {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";

  recognition.onstart = () => {
    alert("Listening...");
   };

   recognition.onerror = (event) => {
   alert("Error: " + event.error);
   };

    recognition.start(); 

   recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;

    if (field === "breakfast") {
      setBreakfast(text);
    }

    if (field === "lunch") {
      setLunch(text);
    }

    if (field === "dinner") {
      setDinner(text);
    }
   };
   } 

  const calendarCells = [
    null,
    null,
    null,
    1,
    2,
    3,
    4,

    5,
    6,
    7,
    8,
    9,
    10,
    11,

    12,
    13,
    14,
    15,
    16,
    17,
    18,

    19,
    20,
    21,
    22,
    23,
    24,
    25,

    26,
    27,
    28,
    29,
    30,
    31,
  ];

  if (view === "calendar") {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "auto",
          padding: "20px",
          fontFamily: "Arial",
        }}
      >
        <h1 style={{ textAlign: "center" }}>
          MealAI Alpha 1
        </h1>

        <h2 style={{ textAlign: "center" }}>
          {selectedMonth} 2026
        </h2>

        <select
          value={selectedMonth}
          onChange={(e) =>
            setSelectedMonth(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            fontSize: "16px",
          }}
        >
          {months.map((month) => (
            <option
              key={month}
              value={month}
            >
              {month}
            </option>
          ))}
        </select>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "8px",
            marginBottom: "10px",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "8px",
          }}
        >
          {calendarCells.map((day, index) =>
            day ? (
              <button
                key={index}
                onClick={() => openDay(day)}
                style={{
                  height: "60px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "18px",
                  backgroundColor:
                    savedMeals[
                      `${selectedMonth}-${day}`
                    ]
                      ? "#4CAF50"
                      : "#EAEAEA",
                  color:
                    savedMeals[
                      `${selectedMonth}-${day}`
                    ]
                      ? "white"
                      : "black",
                }}
              >
                {day}
              </button>
            ) : (
              <div key={index}></div>
            )
          )}
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          🟩 Green days contain saved meals
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <button
        onClick={() => setView("calendar")}
        style={{
          padding: "10px 15px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        ← Back to Calendar
      </button>

      <h2>
        Meals for {selectedMonth} {selectedDate}
      </h2>

<div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  }}
>
  <input
    type="text"
    placeholder="Breakfast"
    value={breakfast}
    onChange={(e) =>
      setBreakfast(e.target.value)
    }
    style={{
      flex: 1,
      padding: "12px",
      fontSize: "16px",
    }}
  />

  <button
    type="button"
    onClick={() =>
      startListening("breakfast")
    }
  >
    🎤
  </button>
</div>

     <div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  }}
   > 
    <input
    type="text"
    placeholder="Lunch"
    value={lunch}
    onChange={(e) =>
      setLunch(e.target.value)
    }
    style={{
      flex: 1,
      padding: "12px",
      fontSize: "16px",
    }}
   />

    <button
    onClick={() =>
      startListening("lunch")
     }
     >
     🎤
     </button>
      </div>

      <div
      style={{
     display: "flex",
     gap: "10px",
     marginBottom: "15px",
     }}
     >
      <input
     type="text"
     placeholder="Dinner"
     value={dinner}
     onChange={(e) =>
      setDinner(e.target.value)
     }
     style={{
      flex: 1,
      padding: "12px",
      fontSize: "16px",
     }}
     />

     <button
     onClick={() =>
      startListening("dinner")
     }
      >
      🎤
       </button>
       </div>

      <button
        onClick={saveMeals}
        style={{
          width: "100%",
          padding: "15px",
          fontSize: "18px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Save Meals
      </button>
    </div>
  );
}

export default App;