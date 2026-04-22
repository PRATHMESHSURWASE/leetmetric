document.addEventListener("DOMContentLoaded", function () {
  const searchBtn = document.getElementById("search-btn");
  const userInput = document.getElementById("user-input");
  const statsContainer = document.getElementById("stats-container");
  const statsCard=document.getElementById("stats-card");
  const progrss=document.querySelector(".progressbar");

  const easyLabel = document.getElementById("easy-label");
  const mediumLabel = document.getElementById("medium-label");
  const hardLabel = document.getElementById("hard-label");

    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");

  function validateUsername(userName) {
    if (!userName || userName.trim() === "") {
      alert("Enter valid username");
      return false;
    }

    const regex = /^[a-zA-Z0-9_]+$/;

    if (!regex.test(userName)) {
      alert("Invalid username");
      return false;
    }

    return true;
  }

  async function fetchUserDetails(username) {
    try {
      searchBtn.textContent = "Searching...";
      searchBtn.disabled = true;
      //statsContainer.classList.add("hidden");

      // const response = await fetch(url);
      const proxyUrl = "https://cors-anywhere.herokuapp.com/";
      const targetUrl = "https://leetcode.com/graphql/";

      const myHeaders = new Headers();
      myHeaders.append("content-type", "application/json");

      const graphql = JSON.stringify({
        query:
          "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
        variables: { username: `${username}` },
      });
      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: graphql,
      };

      const response = await fetch(proxyUrl + targetUrl, requestOptions);
      if (!response.ok) {
        throw new Error("Unable to fetch the User details");
      }
      const parsedData = await response.json();
      console.log("Logging data: ", parsedData);
statsContainer.classList.remove("hidden");
      displayUserData(parsedData);
    } catch (error) {
      alert(error.message);
    } finally {
      searchBtn.textContent = "Search";
      searchBtn.disabled = false;
    }
  }
  function updateCircle(solved, total, label, circle,color) {
    const progressBar=(solved/total)*100;
  circle.style.background = `conic-gradient(${color} ${progressBar}%, #1f2937 0%)`;
    label.textContent=`${solved}/${total}`;
  }
  function displayUserData(parsedData) {
    
    const totalQuestion = parsedData.data.allQuestionsCount[0].count;
    const totalEasyQuestion = parsedData.data.allQuestionsCount[1].count;
    const totalMediumQuestion = parsedData.data.allQuestionsCount[2].count;
    const totalHardQuestion = parsedData.data.allQuestionsCount[3].count;

    const myTotalQuestion =
      parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
    const myTotalEasyQuestion =
      parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
    const myTotalMediumQuestion =
      parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
    const myTotalHardQuestion =
      parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

updateCircle(myTotalEasyQuestion, totalEasyQuestion, easyLabel, easyProgressCircle,"#22c55e");
updateCircle(myTotalMediumQuestion, totalMediumQuestion, mediumLabel, mediumProgressCircle,"#eab308");
updateCircle(myTotalHardQuestion, totalHardQuestion, hardLabel, hardProgressCircle, "#ef4444");

const cardData=[
  {label:"Overall Submission",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions},
  {label:"Easy Submission",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions},
  {label:"Medium Submission",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions},
  {label:"Hard Submission",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions},
];

  
  }

  searchBtn.addEventListener("click", function () {
    const userName = userInput.value.trim();

    if (validateUsername(userName)) {
      fetchUserDetails(userName);
    }
  });
});
