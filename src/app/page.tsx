"use client";

import { useState } from "react";

export default function AlterarSensor() {
  const [nome, setNome] = useState("");
  const [link, setLink] = useState("");
  const [tipoInfo, setTipoInfo] = useState("");
  const [publico, setPublico] = useState(false);
  const [privado, setPrivado] = useState(false);

  function handleSalvar() {
    const dados = {
      nome,
      link,
      tipoInfo,
      visibilidade: publico ? "Públicas" : privado ? "Privadas" : "Não definido",
    };
    console.log(dados);
  }

  function handleExcluir() {
    setNome("");
    setLink("");
    setTipoInfo("");
    setPublico(false);
    setPrivado(false);
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen p-4 bg-white">

      {/* BARRA SUPERIOR - MESMA COR DO CARD (#fff8dd) */}
      <div className="w-full max-w-md bg-[#fff8dd] p-3 rounded flex items-center mb-6">
        <button className="text-xl font-bold mr-4">&larr;</button>
        <h1 className="text-center flex-1 font-semibold">
          Alterar Sensores
        </h1>
      </div>

      {/* CARD DO FORMULÁRIO */}
      <div className="w-full max-w-md bg-[#fff8dd] p-5 rounded-lg shadow">

        <div className="flex flex-col gap-3">

          <input
            className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors duration-200"
            placeholder="Nome do Sensor"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors duration-200"
              placeholder="Link do Sensor"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />

            <input
              className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors duration-200"
              placeholder="Tipo Info"
              value={tipoInfo}
              onChange={(e) => setTipoInfo(e.target.value)}
            />
          </div>

          <p className="mt-2 font-bold">Você prefere que suas informações sejam:</p>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={publico}
              onChange={() => {
                setPublico(!publico);
                if (!publico) setPrivado(false);
              }}
            />
            <span>Públicas</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={privado}
              onChange={() => {
                setPrivado(!privado);
                if (!privado) setPublico(false);
              }}
            />
            <span>Privadas</span>
          </div>

          {/* BOTÕES */}
          <div className="flex justify-center gap-6 mt-4">
            <button
              className="bg-green-700 hover:bg-green-600 transition-colors duration-200 text-white px-6 py-2 rounded"
              onClick={handleSalvar}
            >
              Salvar
            </button>

            <button
              className="bg-red-700 hover:bg-red-600 transition-colors duration-200 text-white px-6 py-2 rounded"
              onClick={handleExcluir}
            >
              Excluir
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
