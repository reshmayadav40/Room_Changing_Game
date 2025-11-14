// let currentRoom = 1;
// let score = 0;
// let username = "";

// function startGame() {
//   username = document.getElementById("username").value;
//   document.getElementById("login-screen").style.display = "none";
//   document.getElementById("game-screen").style.display = "block";

//   fetch(`/resume/${username}`)
//     .then(res => res.json())
//     .then(data => {
//       if (data.username) {
//         currentRoom = data.room;
//         score = data.score;
//         alert("Welcome back! Resuming your game.");
//       }
//     });
// }

// function submitAnswer() {
//   const answer = document.getElementById("answer").value.toLowerCase();
//   const correctAnswers = {
//     1: "towel",
//     2: "echo",
//     3: "keyboard"
//   };

//   if (answer === correctAnswers[currentRoom]) {
//     score += 10;
//     currentRoom++;
//     saveProgress();
//     if (currentRoom > 3) {
//       alert("🎉 You escaped! Score: " + score);
//       location.reload();
//     } else {
//       document.getElementById("room-title").innerText = `Room ${currentRoom}`;
//       document.getElementById("puzzle").innerText = getPuzzle(currentRoom);
//       document.getElementById("answer").value = "";
//     }
//   } else {
//     alert("Wrong answer! Try again.");
//   }
// }

// function getPuzzle(room) {
//   return {
//     1: "What gets wetter the more it dries?",
//     2: "I speak without a mouth and hear without ears. What am I?",
//     3: "I have keys but no locks. What am I?"
//   }[room];
// }

// function saveProgress() {
//   fetch('/progress', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ username, room: currentRoom, score })
//   });
// }






const input = document.getElementById("pass");
const outer = document.querySelector(".outer");
const firstBtn = document.getElementById("first");
let currentRoom = 2;

firstBtn.addEventListener("click", () => {
  if (input.value === "open123") {
    alert("Door Opened! ✅");
    document.querySelector(".rom").style.display = "none";
    document.querySelector(".room2").style.display = "block";

    input.value = "";

    if (!document.getElementById("puzzleBtn")) {
      const btn = document.createElement("button");
      btn.id = "puzzleBtn";
      btn.textContent = "Try Math Puzzle";
      btn.style.marginTop = "10px";
      outer.appendChild(btn);

      let cick = 0;
      let p = document.createElement("p");
      let count = 0;

      if (cick < 6) {
        btn.addEventListener("click", () => {
          const a = Math.floor(Math.random() * 10) + 1;
          const b = Math.floor(Math.random() * 10) + 1;
          const c = Math.floor(Math.random() * 10) + 1;

          const userAns = prompt(`What's ${a} × ${b} + ${c}? 🤔`);
          const correctAns = a * b + c;

          if (parseInt(userAns) === correctAns) {
            alert("Your answer is correct 👏");

            if (!document.getElementById("nextBtn")) {
              let nextbtn = document.createElement("button");
              nextbtn.id = "nextBtn";
              nextbtn.textContent = "Next Room";
              nextbtn.style.backgroundColor = "green";
              btn.style.display = "none";

              cick += 1;
              count += 10;
              p.innerText = `Your score: ${count}`;
              outer.appendChild(p);
              outer.appendChild(nextbtn);

              nextbtn.addEventListener("click", () => {
                document.querySelector(`.room${currentRoom}`).style.display =
                  "none";
                currentRoom += 1;
                let nextRoom = document.querySelector(`.room${currentRoom}`);
                if (nextRoom) {
                  nextRoom.style.display = "block";
                } else {
                  alert(" All rooms done! You escaped! 🎉");
                  
                  
                    setInterval(() => {
                       p.innerText = '';
                      nextbtn.style.display = "none";
                      console.log('ram');
                      nextRoom.style.display = "none";
                    }, 3000)
                }

                btn.style.display = "block";
                nextbtn.remove();
              });
            }
          } else {
            cick += 1;
            alert(`Answer is wrong ❌. Correct answer was ${correctAns}`);
          }
        });
      }
    }
  } else {
    alert("Wrong password! ❌");
  }
});


