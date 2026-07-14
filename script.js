function calculateBMI() {

    let weight = document.getElementById("weight").value;

    let height = document.getElementById("height").value;

    let resultBox = document.getElementById("bmiResult");

    if (weight === "" || height === "") {

        resultBox.innerHTML =
            "<p>Please enter both weight and height.</p>";

        return;
    }

    if (weight <= 0 || height <= 0) {

        resultBox.innerHTML =
            "<p>Please enter valid positive numbers.</p>";

        return;
    }

    let heightInMeters = height / 100;

    let bmi = weight / (heightInMeters * heightInMeters);

    bmi = bmi.toFixed(2);

    let category = "";

    if (bmi < 18.5) {

        category = "Underweight";

    } else if (bmi < 25) {

        category = "Normal Weight";

    } else if (bmi < 30) {

        category = "Overweight";

    } else {

        category = "Obese";

    }

    resultBox.innerHTML =
        "<p><strong>Your BMI is " + bmi + "</strong></p>" +
        "<p>You are in the " + category + " range.</p>";

}

let waterGlasses = 0;

function drinkWater() {

    if (waterGlasses < 8) {

        waterGlasses = waterGlasses + 1;

    }

    let waterCount =
        document.getElementById("waterCount");

    let waterProgress =
        document.getElementById("waterProgress");

    let waterMessage =
        document.getElementById("waterMessage");

    waterCount.innerHTML =
        waterGlasses + " / 8 Glasses";

    let progressPercentage =
        (waterGlasses / 8) * 100;

    waterProgress.style.width =
        progressPercentage + "%";

    if (waterGlasses === 8) {

        waterMessage.innerHTML =
            "🎉 Great job! You completed your daily water goal.";

    } else {

        waterMessage.innerHTML =
            "Keep going! Your body will thank you. 💧";

    }

}

let wellnessTips = [

    {
        icon: "🚶",
        tip: "Take a 10-minute walk after your meal."
    },

    {
        icon: "💧",
        tip: "Drink a glass of water after waking up."
    },

    {
        icon: "🥗",
        tip: "Add one fruit or vegetable to your meal today."
    },

    {
        icon: "🧘",
        tip: "Take five minutes to stretch and breathe slowly."
    },

    {
        icon: "😌",
        tip: "Close your eyes and take ten slow deep breaths."
    },

    {
        icon: "🌙",
        tip: "Avoid using your phone 30 minutes before sleeping."
    },

    {
        icon: "🏋️",
        tip: "Move your body for at least 20 minutes today."
    },

    {
        icon: "🧠",
        tip: "Take a short break when your mind feels overloaded."
    }

];

function showNewTip() {

    let randomNumber =
        Math.floor(Math.random() * wellnessTips.length);

    let selectedTip =
        wellnessTips[randomNumber];

    document.getElementById("tipIcon").innerHTML =
        selectedTip.icon;

    document.getElementById("wellnessTip").innerHTML =
        selectedTip.tip;

}

function showWorkout(level) {

    let workoutDisplay =
        document.getElementById("workoutDisplay");

    if (level === "beginner") {

        workoutDisplay.innerHTML = `
            <div class="workout-display-icon">🌱</div>

            <h2>Beginner Full Body Workout</h2>

            <p>
                Complete 3 rounds. Rest for 60 seconds
                between each round.
            </p>

            <div class="exercise-list">

                <div class="exercise-item">
                    <strong>Bodyweight Squats</strong>
                    <span>12 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Knee Push-Ups</strong>
                    <span>10 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Glute Bridges</strong>
                    <span>15 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Standing Knee Raises</strong>
                    <span>20 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Plank</strong>
                    <span>20 Seconds</span>
                </div>

            </div>
        `;

    } else if (level === "intermediate") {

        workoutDisplay.innerHTML = `
            <div class="workout-display-icon">💪</div>

            <h2>Intermediate Strength Workout</h2>

            <p>
                Complete 4 rounds. Rest for 45 seconds
                between each round.
            </p>

            <div class="exercise-list">

                <div class="exercise-item">
                    <strong>Squats</strong>
                    <span>20 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Push-Ups</strong>
                    <span>15 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Walking Lunges</strong>
                    <span>20 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Mountain Climbers</strong>
                    <span>30 Seconds</span>
                </div>

                <div class="exercise-item">
                    <strong>Plank</strong>
                    <span>45 Seconds</span>
                </div>

            </div>
        `;

    } else if (level === "advanced") {

        workoutDisplay.innerHTML = `
            <div class="workout-display-icon">🔥</div>

            <h2>Advanced Intense Workout</h2>

            <p>
                Complete 5 rounds. Rest for 30 seconds
                between each round.
            </p>

            <div class="exercise-list">

                <div class="exercise-item">
                    <strong>Jump Squats</strong>
                    <span>20 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Diamond Push-Ups</strong>
                    <span>15 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Jumping Lunges</strong>
                    <span>20 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Burpees</strong>
                    <span>15 Reps</span>
                </div>

                <div class="exercise-item">
                    <strong>Plank</strong>
                    <span>60 Seconds</span>
                </div>

            </div>
        `;

    }

    workoutDisplay.scrollIntoView({
        behavior: "smooth"
    });

}

function showNutritionPlan(goal) {

    let nutritionPlan =
        document.getElementById("nutritionPlan");

    if (goal === "lose") {

        nutritionPlan.innerHTML = `
            <div class="nutrition-plan-icon">🔥</div>

            <h2>Weight Management Meal Plan</h2>

            <p>
                Focus on balanced meals, protein,
                vegetables and controlled portions.
            </p>

            <div class="meal-list">

                <div class="meal-item">
                    <h4>🌅 Breakfast</h4>
                    <p>
                        Oats with milk and one fruit.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>☀️ Lunch</h4>
                    <p>
                        2 rotis, dal, sabji, salad and curd.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>🌤 Evening Snack</h4>
                    <p>
                        Fruit, buttermilk or a handful of nuts.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>🌙 Dinner</h4>
                    <p>
                        Light dinner with vegetables and protein.
                    </p>
                </div>

            </div>
        `;

    } else if (goal === "maintain") {

        nutritionPlan.innerHTML = `
            <div class="nutrition-plan-icon">⚖️</div>

            <h2>Balanced Maintenance Meal Plan</h2>

            <p>
                Eat balanced meals and maintain a healthy
                combination of protein, carbs and vegetables.
            </p>

            <div class="meal-list">

                <div class="meal-item">
                    <h4>🌅 Breakfast</h4>
                    <p>
                        Eggs or poha with milk and one banana.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>☀️ Lunch</h4>
                    <p>
                        3 rotis, dal, sabji, rice and curd.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>🌤 Evening Snack</h4>
                    <p>
                        Fruit, milk or roasted chana.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>🌙 Dinner</h4>
                    <p>
                        Roti, vegetables, dal and salad.
                    </p>
                </div>

            </div>
        `;

    } else if (goal === "gain") {

        nutritionPlan.innerHTML = `
            <div class="nutrition-plan-icon">💪</div>

            <h2>Healthy Weight Gain Meal Plan</h2>

            <p>
                Increase healthy calories and include
                protein in your daily meals.
            </p>

            <div class="meal-list">

                <div class="meal-item">
                    <h4>🌅 Breakfast</h4>
                    <p>
                        Milk, banana, oats and peanut butter.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>☀️ Lunch</h4>
                    <p>
                        4 rotis, dal, rice, sabji and curd.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>🌤 Evening Snack</h4>
                    <p>
                        Banana shake, nuts or peanut butter sandwich.
                    </p>
                </div>

                <div class="meal-item">
                    <h4>🌙 Dinner</h4>
                    <p>
                        Roti, rice, dal, vegetables and a protein source.
                    </p>
                </div>

            </div>
        `;

    }

    nutritionPlan.scrollIntoView({
        behavior: "smooth"
    });

}

function startBreathing(){

    let text =
        document.getElementById("breathingText");

    text.innerHTML = "Breathe In...";

    setTimeout(function(){

        text.innerHTML = "Hold...";

    },4000);

    setTimeout(function(){

        text.innerHTML = "Breathe Out...";

    },8000);

    setTimeout(function(){

        text.innerHTML = "Exercise Complete 😊";

    },12000);

}
function setMood(mood){

    let moodText =
        document.getElementById("moodText");

    moodText.innerHTML =
        "Today's Mood : " + mood;

}

let quotes = [

"Believe in yourself. Small progress every day adds up to big results.",

"Your mental health is just as important as your physical health.",

"Every day is a new opportunity to grow.",

"Take one step at a time. Progress is still progress.",

"Peace begins with a deep breath."

];

function changeQuote(){

    let random =
        Math.floor(Math.random()*quotes.length);

    document.getElementById("dailyQuote").innerHTML =
        quotes[random];

}

let meditationTime = 30;
let meditationInterval;

function startMeditation(){

    meditationTime = 30;

    document.getElementById("timerDisplay").innerHTML =
        meditationTime;

    clearInterval(meditationInterval);

    meditationInterval = setInterval(function(){

        meditationTime--;

        document.getElementById("timerDisplay").innerHTML =
            meditationTime;

        if(meditationTime<=0){

            clearInterval(meditationInterval);

            document.getElementById("timerDisplay").innerHTML =
                "Done 😊";

        }

    },1000);

}

function loginUser(){

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    if(username==="" || password===""){

        document.getElementById("loginMessage").innerHTML =
        "Please enter username and password.";

        return;

    }

    localStorage.setItem("username",username);

    window.location.href="dashboard.html";

}

window.onload = function(){

    let storedName = localStorage.getItem("username");

    if(storedName){

        let user = document.getElementById("userName");

        if(user){

            user.innerHTML = storedName;

        }

    }

}