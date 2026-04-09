window.addEventListener("DOMContentLoaded", function () {
   document.querySelector("#loadProfileBtn").addEventListener("click", function () {
      const username = document.querySelector("#username").value.trim();
      const url = `https://api.github.com/users/${username}`;

      fetch(url)
         .then(response => response.json())
         .then(user => {
            const imageParagraph = document.querySelector("#profileImage");
            const profileTable = document.querySelector("#profileTable");

            imageParagraph.innerHTML = "";
            profileTable.innerHTML = `
               <tr>
                  <th>Name</th>
                  <th>Blog</th>
                  <th>Account Created</th>
               </tr>
            `;

            const img = document.createElement("img");
            img.src = user.avatar_url;
            img.alt = user.login;
            imageParagraph.appendChild(img);

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = user.name;

            const blogCell = document.createElement("td");
            blogCell.textContent = user.blog;

            const createdCell = document.createElement("td");
            createdCell.textContent = user.created_at;

            row.appendChild(nameCell);
            row.appendChild(blogCell);
            row.appendChild(createdCell);

            profileTable.appendChild(row);
         })
         .catch(error => {
            console.log("Error fetching GitHub profile:", error);
         });
   });
});