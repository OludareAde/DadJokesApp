const express = require("express");
const db = require("./config/dbinfo");
const router = express.Router();

router.post("/jokes", (req, res) => {
	let joke = req.body;
	let sql = "INSERT INTO jokes (question, answer, rating) VALUES (?, ?, ?)";
	let values = [joke.question, joke.answer, joke.rating];
	db.query(sql, values, (err, results) => {
		if (err) throw err;
		res.send(results);
	});
});

// get all the jokes
router.get("/jokes", (req, res) => {
	let sql = "select * from jokes";
	db.query(sql, (error, result) => {
		if (error) throw error;
		res.send(result);
	});
});

//get a single joke
router.get("/jokes/:id", (req, res) => {
	let sql = `select * from jokes WHERE id=${req.params.id}`;
	db.query(sql, (error, result) => {
		if (error) throw error;
		res.send(result);
	});
});

//get a random joke
router.get("/randomjokes", (req, res) => {
	let sql = "SELECT * FROM jokes ORDER BY RAND() LIMIT 1";
	db.query(sql, (error, result) => {
        		if (error) throw error;
		
		res.send(result);
	});
});

router.put("/jokes/:id", (req, res) => {
	let joke = req.body;
	let sql = `UPDATE jokes SET question= '${joke.question}', answer='${joke.answer}', rating=${joke.rating} WHERE id=${req.params.id}`;
	db.query(sql, (err, result) => {
		if (err) throw err;
		res.send("joke updated...");
	});
});

router.delete("/jokes/:id", (req, res) => {
	let sql = `DELETE FROM jokes WHERE ID=${req.params.id}`;
	db.query(sql, (err, result) => {
		if (err) throw err;
		res.send("Joke deleted...");
	});
});

module.exports = router;
