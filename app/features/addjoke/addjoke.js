async function addJoke(question, answer, rating) {
	try {
		const response = await fetch("/japi/jokes", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ question, answer, rating }),
		});

        console.log(response);
		if (response.ok) {
			alert("Jokes added successfully");
		} else {
			alert("failed to add joke");
		}
	} catch (error) {
		console.log(error);
	}
}

document
	.getElementById("add-joke-form")
	.addEventListener("submit", async (event) => {
		event.preventDefault();

		const questionElement = document.getElementById("question");
		const answerElement = document.getElementById("answer");
		const ratingElement = document.getElementById("rating");

		const question = questionElement.value;
		const answer = answerElement.value;
		const rating = ratingElement.value;
        console.log(question , answer, rating)

        await addJoke(question, answer, rating);
	});
