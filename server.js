const express = require("express");
const exphbs = require("express-handlebars");
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.engine("handlebars", exphbs.engine({ defaultLayout: false }));
app.set("view engine", "handlebars");
let pessoas = [
    { id: 1, nome: "Pessoa1" },
    { id: 2, nome: "Pessoa2" },
    { id: 3, nome: "Pessoa3" },
];

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/pessoas", (req, res) => {
    res.render("listarPessoas", { pessoas });
});

app.get("/pessoa/nova", (req, res) => {
    res.render("cadastrarPessoa");
});

app.post("/pessoas", (req, res) => {
    const nome = req.body.nome;
    const novaPessoa = {
        id: pessoas.lenght + 1,
        nome: nome
    };

    pessoas.push(novaPessoa);

    res.render("listarPessoas", { pessoas });
});

app.get("/pessoa/id", (req, res) => {

    const id = parseInt(req.params.id);
    const pessoa = pessoas.find(p => p.id === id);
    
    if (pessoa) {
        res.render("detalharPessoa", { pessoa });
    } else {
        res.status(404).send("pessoa nao encontrada");
    }
});



app.listen(port, () => {
    console.log(`Servidor em execução: http://localhost:${port}`)
});