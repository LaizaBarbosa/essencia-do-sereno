const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ============================================
// DADOS MOCKADOS - SERVIÇOS
// ============================================
const servicosMockados = {
  massagens: [
    {
      id: 1,
      titulo: "Massagem Relaxante",
      descricao: "Massagem terapêutica para alívio de tensões e relaxamento profundo",
      duracao: "60 minutos",
      preco: "R$ 120,00",
      imagem: "img/massagemRelaxante.jpg",
      horarios: [
        { "dia": "2025-12-5", "horario": "14:00" },
        { "dia": "2025-12-10", "horario": "10:00" },
        { "dia": "2025-12-12", "horario": "9:00" },
      ]
    },
    {
      id: 2,
      titulo: "Massagem Desportiva",
      descricao: "Técnicas especializadas para atletas e pessoas ativas",
      duracao: "50 minutos",
      preco: "R$ 100,00",
      imagem: "img/massagemDesportiva.png",
      horarios: [
        { "dia": "2025-12-4", "horario": "10:00" },
        { "dia": "2025-12-9", "horario": "10:30" },
        { "dia": "2025-12-12", "horario": "15:30" },
      ]
    },
    {
      id: 3,
      titulo: "Massagem Aromaterápica",
      descricao: "Combinação de massagem com óleos essenciais relaxantes",
      duracao: "60 minutos",
      preco: "R$ 150,00",
      imagem: "img/massagemAromaterapica.png",
      horarios: [
        { "dia": "2025-12-5", "horario": "11:00" },
        { "dia": "2025-12-11", "horario": "16:00" },
        { "dia": "2025-12-16", "horario": "9:30" },
      ]
    }
  ],
  limpezaPele: [
    {
      id: 4,
      titulo: "Limpeza de Pele Profunda",
      descricao: "Tratamento completo para limpeza e hidratação da pele",
      duracao: "45 minutos",
      preco: "R$ 80,00",
      imagem: "img/limpezaProfunda.png",
      horarios: [
        { "dia": "2025-12-1", "horario": "14:30" },
        { "dia": "2025-12-5", "horario": "10:00" },
        { "dia": "2025-12-9", "horario": "10:00" },
      ]
    },
    {
      id: 5,
      titulo: "Peeling Químico",
      descricao: "Renovação celular com produtos de qualidade profissional",
      duracao: "40 minutos",
      preco: "R$ 95,00",
      imagem: "img/peelingQuimico.png",
      horarios: [
        { "dia": "2025-12-5", "horario": "9:00" },
        { "dia": "2025-12-10", "horario": "14:00" },
        { "dia": "2025-12-15", "horario": "11:00" },
      ]
    },
    {
      id: 6,
      titulo: "Limpeza de Pele Hidratante",
      descricao: "Procedimento suave para remoção de impurezas e hidratação profunda",
      duracao: "50 minutos",
      preco: "R$ 90,00",
      imagem: "img/limpezaHidratante.png",
      horarios: [
        { "dia": "2025-12-4", "horario": "11:00" },
        { "dia": "2025-12-10", "horario": "14:30" },
        { "dia": "2025-12-11", "horario": "9:30" },
      ]
    }
  ],
  banhoErvas: [
    {
      id: 7,
      titulo: "Banho de Ervas Relaxante",
      descricao: "Banho aromático com ervas naturais para total relaxamento",
      duracao: "30 minutos",
      preco: "R$ 70,00",
      imagem: "img/banhoRelaxante.png",
      horarios: [
        { "dia": "2025-12-3", "horario": "14:30" },
        { "dia": "2025-12-8", "horario": "10:00" },
        { "dia": "2025-12-8", "horario": "14:00" },
      ]
    },
    {
      id: 8,
      titulo: "Banho Desintoxicante",
      descricao: "Tratamento com ervas que ajudam na desintoxicação do corpo",
      duracao: "35 minutos",
      preco: "R$ 85,00",
      imagem: "img/banhoDesintoxicante.png",
      horarios: [
        { "dia": "2025-12-5", "horario": "15:00" },
        { "dia": "2025-12-8", "horario": "15:30" },
        { "dia": "2025-12-12", "horario": "11:00" },
      ]
    },
    {
      id: 9,
      titulo: "Banho Energizante",
      descricao: "Banho preparado com ervas revigorantes para renovar corpo e mente",
      duracao: "30 minutos",
      preco: "R$ 75,00",
      imagem: "img/banhoEnergizante.png",
      horarios: [
        { "dia": "2025-12-2", "horario": "10:00" },
        { "dia": "2025-12-5", "horario": "11:00" },
        { "dia": "2025-12-12", "horario": "14:30" },
      ]
    }
  ]
};


function getServicos(){return servicosMockados};

function getServicoPorId(id){
    for (const categoria in servicosMockados) {
        const servico = servicosMockados[categoria].find(s => s.id === id);
        if (servico) return servico;
    }
    return null;
}


// ============================================
// FUNÇÃO PARA EXCLUIR UM HORÁRIO
// ============================================
function excluirHorario(servicoId, indexHorario) {
    // Encontra a categoria e o serviço
    for (const categoria in servicosMockados) {
        const servico = servicosMockados[categoria].find(s => s.id === servicoId);
        
        if (servico) {
            // Verifica se o índice é válido
            if (indexHorario >= 0 && indexHorario < servico.horarios.length) {
                // Remove o horário do array
                servico.horarios.splice(indexHorario, 1);
                return {
                    sucesso: true,
                    mensagem: "Horário excluído com sucesso",
                    servico: servico
                };
            } else {
                return {
                    sucesso: false,
                    mensagem: "Índice de horário inválido"
                };
            }
        }
    }
    
    return {
        sucesso: false,
        mensagem: "Serviço não encontrado"
    };
}



// ============================================
// ENDPOINTS DE API
// ============================================

app.get('/api/servicos', (req, res) => {
    res.json(getServicos());
});

app.get('/api/servicos/:id', (req, res) => {
    const servico = getServicoPorId(Number(req.params.id));
    if (!servico) return res.status(404).json({ erro: 'serviço não encontrado.' });
    res.json(servico);
});

app.delete('/api/servicos/:servicoId/horarios/:indexHorario', (req, res) => {
    const { servicoId, indexHorario } = req.params;
    const resultado = excluirHorario(parseInt(servicoId), parseInt(indexHorario));
    
    if (resultado.sucesso) {
        res.json(resultado);
    } else {
        res.status(400).json(resultado);
    }
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));