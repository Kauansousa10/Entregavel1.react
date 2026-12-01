import React from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Lista from "./components/Lista";
import Footer from "./components/Footer";

function App() {
  const tarefas = ["Estudar React", "Organizar tarefas", "Revisar estudos"];

  return (
    <>
      <Header />

      <main>
        <h2>Bem-vindo ao MOVA</h2>
        <p>Organize suas tarefas do dia a dia.</p>

        <Card
          titulo="Organização"
          descricao="Organize suas atividades."
        />

        <Card
          titulo="Produtividade"
          descricao="Acompanhe suas tarefas."
        />

        <h2>Lista de tarefas</h2>
        <Lista itens={tarefas} />
      </main>

      <Footer />
    </>
  );
}

export default App;