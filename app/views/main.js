async function getRandomJokes() {
	await fetch("/japi/randomjokes")
		.then((response) => response.json())
		.then((data) => {
            console.log(data)
			const jokeQuestion = document.getElementById("joke-question");
			const jokeAnswer = document.getElementById("joke-answer");
			jokeQuestion.textContent = data[0].question;
			jokeAnswer.textContent = data[0].answer;
		})
		.catch((error) => console.log(error));
}


document.getElementById('get-jokes').addEventListener('click', getRandomJokes)