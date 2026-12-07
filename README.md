# BarberPro 💈

> 🚧 **Status do Projeto:** Em andamento — front-end iniciado, **ainda sem back-end e sem banco de dados** (os dados hoje ficam apenas no `localStorage` do navegador).

O BarberPro é um sistema desenvolvido para facilitar o gerenciamento de agendamentos em barbearias, proporcionando praticidade tanto para os clientes quanto para os profissionais. A plataforma permite que os clientes visualizem os horários disponíveis, escolham seus serviços, selecionem o barbeiro de sua preferência e realizem agendamentos de forma rápida e intuitiva.

## 📖 Sobre o progresso atual

O **BarberPro** ainda não está concluído. A parte visual e interativa no front-end já está em construção com persistência temporária no `localStorage`, mas **o projeto ainda não possui back-end nem banco de dados** para armazenar as informações de forma centralizada e permanente.

## ✅ O que já foi feito

- **Interface e navegação:** menu lateral com seções de Dashboard, Agendamentos, Clientes e Barbeiros.
- **Clientes e Barbeiros:** cadastro, edição, listagem e exclusão (com bloqueio quando há agendamento ativo não cancelado).
- **Agendamentos:** criação, edição, conclusão, cancelamento, exclusão, ordenação por data/hora e verificação básica de conflito de horário.
- **Persistência local temporária:** salvamento automático dos dados no `localStorage`.

## 🔨 O que falta fazer

- [ ] **Desenvolver o back-end:** criar a API e as regras de negócio no servidor.
- [ ] **Configurar o banco de dados:** modelar tabelas/coleções e persistir clientes, barbeiros, serviços e agendamentos fora do navegador.
- [ ] **Integrar front-end ao back-end:** substituir o `localStorage` pelas requisições à API.

## 🛠️ Tecnologias atuais

- **React** + **TypeScript** + **Vite** + **CSS**
- **localStorage** *(apenas enquanto o back-end e o banco de dados não são implementados)*

## ▶️ Como rodar o front-end localmente

```bash
cd frontend
npm install
npm run dev
