window.addEventListener("DOMContentLoaded", function () {
   const data = {
      name: "Nelson Dang",
      countries: [
         { name: "Vietnam", year: 2023 },
         { name: "Mexico", year: 2024 },
         { name: "Canada", year: 2022 }
      ]
   };

   fetch("https://thejsway-server.herokuapp.com/api/countries", {
      method: "POST",
      headers: {
         "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
   })
      .then(response => response.text())
      .then(result => {
         console.log("Server response:", result);
      })
      .catch(error => {
         console.log("Error sending countries:", error);
      });
});