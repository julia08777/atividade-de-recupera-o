const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());


app.post("/mensagem", (req, res) => {
  try {
    const { nome, senha, email } = req.body;

    if (!nome || !senha || !email) {
      return res.status(400).json({
        erro: "Por favor, envie os campos 'nome', 'senha' e 'email'.",
      });
    }

    if (nome.length < 10) {
      return res.status(400).json({ erro: "O nome deve ter no mínimo 10 caracteres." });
    }

    if (!email.includes("@gmail.com")) {
      return res.status(400).json({ erro: "O email deve ser um Gmail válido (ex: usuario@gmail.com)." });
    }

    if (senha.length < 16) {
      return res.status(400).json({ erro: "A senha deve ter no mínimo 16 caracteres." });
    }

     if (nome !== nome || senha !== senha|| email !== email) {
      return res.status(401).json({
        erro: Usuário( `'${nome}' não autorizado. Verifique nome, email ou senha,`)
      });
    }

    const anotacao = `Olá ${nome}`;

    res.status (201).json({
      message:"Criação do usuário",
      dados: {
        nome,
        email,
        senha,
        anotacao
      },
    });

  } catch (error) {
    console.error("Erro na rota /usuario:", error);
    res.status(500).json({ erro: "Erro interno no servidor." });
  }
});


app.post("/calculo", (req,res)=>{
  try {
    const {numeros}= req.body;

    let soma = 0;

    numeros.forEach(numero => {
      if (isNaN(numero)) {
        return res.status(400).json({error:"Esse numero é inválido"})
      }
      soma= soma+numero;

    });

    res.status(201).json({
      soma:soma
    })
  } catch (error) {
    console.error("Erro ao realizar os calculos numericos:",error);
    res.status(500).json({error:"Erro interno no servidor ao calcular"})
  }
})


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});