const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;


app.use(bodyParser.json());
app.use(express.static("public"));

const db = mysqlCreateConnection({
    host: "localhost",
    user: "root",
    password: "Elisha123",
    database: "cartoonhub"
});

db.connect((err) => {
    if (err) throw err;
    console.log("Connected to MYsql database");

    console.log("Welcome to cartoonhub's API! Manage and explore many different cartoon characters.");

});

app.get('/', (req, res) => {
    res.send(`!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title> cartoonhub.com </title>
    <style>
    body {
    font-family: Arial, sans-serif;
    background-color: #f0f8ff;
    display: flex
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    }
.quiz-container{
width: 80%;
max-width: 800px;
background-color: #fff;
border: 2px solid #ff6347;
padding: 20px;
border-radius: 10px;
box-shadow: 0px 4px 8px rgba(0,0,0,0,.1);

}
h1{
color: #ff6347;
text-align: center;


}
.questions{
display: grid;
grid-template-coulumns: repeat (2, lfr);
gap: 20px;


}
.question{
background-color: #fafafa;
padding: 10px;
border-radius: 8px;
border: 1px solid #ddd;


}
label {display: block; margin-bottom: 5px}
button {
padding: 10px 20px;
background-color: #ff6347
color: #fafafa;
border: none;
border-radius: 5px;
cursor: pointer;
margin-top: 20px;
dosplay: block;'
width: 100%

font-size: 16px;

}
button:hover{ background-color: #ff4500; }
.result{
margin-top: 20px
font-size: 1.5em;
color: #32cd32;
text-align: center;

}
</style>
</head>
<body> 
<div class="quiz-container">
<h1> Cartoon quiz </h1>
<div class="questions">
<div class = "question">
<label> Who lives in a pineapple under the sea?</label>
<input type = "radio" name = "q1" value =" correct"> Spongebob <br>
<input type = "radio" name = "q1"> Tom
</div>
<div class = "question">
<label> Who always chases Jerry?</label>
<input type = "radio" name = "q2" value = "correct"> Tom <br>
<input type = "radio" name = "q2" Scooby
</div>
</div>
<button onClick="checkScore()">Submit

</button>
<div class = "result" id = "result"></div>
</div>


<script>
function checkScore() {
let score = 0;
const correc t= document.querySelectorAll("input[value = "correct"]:checked");
score = correct.length;
document.getElementById("result").innerText = "Your Score" + score;


}

</script>
</body>
</html>

`)


});
app.get("/api /characters", (req, res) => {

    db.query("SELECT * FROM characters ", (err, result) => {
if(err) throw err;
res.json(result);

    });
});
app.post("/api/characters", (req,res)=>{
    const { name, shows, year, fun_fact } = req.body;
    db.query(
'INSERT INTO characters (name, shows, year, fun_fact) VALUES (?,?,?,?)',
[name,shows,year,fun_fact],
() => res.send("Characters added succsessfully.")

    );

});
app.put("/api/characters/:id", (req,res)=>{
const { name, shows, year, fun_fact} = req.body;
db.query('UPDATE characters SET name=?, shows=?, fun_fact=? WHERE id=?',
    [name,shows,year,fun_fact, req.params.id],
() => res.send("Character updated successfully")
);
});

app.delete('/api/characters/:id', (req,res)=>{
db.query(
    'DELETE from characters WHERE id=? ',
    [req.params.id],
    () => res.send("Character deleted successfully")
)
});