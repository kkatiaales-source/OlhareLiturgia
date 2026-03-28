# 🌸 Cerimônia Paraná

Aplicativo web para montar orçamentos de música sacra para casamentos católicos no Paraná.

---

## 🚀 Como rodar localmente

```bash
# 1. Clone ou extraia o projeto
# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente (veja abaixo)
cp .env.example .env.local

# 4. Rode o servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

---

## 🔥 Como configurar o Firebase

### Passo 1 — Criar projeto no Firebase

1. Acesse [firebase.google.com](https://firebase.google.com)
2. Clique em **"Ir para o console"** e depois **"Adicionar projeto"**
3. Dê um nome (ex: `cerimonia-parana`) e finalize

### Passo 2 — Ativar Firestore

1. No menu lateral, clique em **Firestore Database**
2. Clique em **"Criar banco de dados"**
3. Escolha **"Iniciar no modo de teste"** (permite leitura/escrita sem autenticação por 30 dias)
4. Escolha a região **southamerica-east1** (São Paulo) e finalize

### Passo 3 — Ativar Authentication (opcional para login admin)

> O app usa localStorage para proteger o admin, então Authentication não é obrigatório. Mas pode ser útil futuramente.

1. No menu lateral, clique em **Authentication**
2. Clique em **"Começar"** e ative **"E-mail/senha"**

### Passo 4 — Pegar as chaves do projeto

1. Vá em ⚙️ **Configurações do projeto** (ícone de engrenagem)
2. Na aba **"Geral"**, role até **"Seus apps"**
3. Clique em **"<> Web"** e registre o app
4. Copie o objeto `firebaseConfig` com as chaves

### Passo 5 — Configurar o .env.local

Crie o arquivo `.env.local` na raiz do projeto com:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu-projeto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef

# Seu número de WhatsApp (código do país + DDD + número, sem espaços ou traços)
NEXT_PUBLIC_WHATSAPP_NUMBER=5544999999999

# Senha do painel admin (pode personalizar)
NEXT_PUBLIC_ADMIN_PASSWORD=admin123
```

---

## 🗂️ Estrutura do Firestore

O app cria automaticamente as coleções:

| Coleção     | Campos                                                           |
|-------------|------------------------------------------------------------------|
| `canticos`  | `name`, `audioUrl`, `videoUrl`, `price`                         |
| `leituras`  | `name`, `type`, `significado`, `audioUrl`, `videoUrl`, `price`  |
| `orcamentos`| `nomeNoiva`, `dataCasamento`, `pacote`, `canticos`, `leituras`, `total`, `criadoEm` |
| `config`    | doc `pacotes`: `{ basico: 850, elaborado: 1350 }`               |

---

## 📱 Funcionalidades

### Modo Administrador (senha: `admin123`)
- ✅ Cadastrar/editar/excluir cânticos (nome, links de áudio/vídeo, valor)
- ✅ Cadastrar/editar/excluir leituras da missa (com tipo, significado, narração)
- ✅ Configurar valores de referência dos pacotes

### Modo Noiva (acesso livre)
- ✅ Escolher entre Pacote Básico ou Elaborado
- ✅ Selecionar cânticos individualmente com pré-escuta
- ✅ Escolher leituras por categoria com leitura do significado
- ✅ Total calculado em tempo real
- ✅ Envio de orçamento detalhado pelo WhatsApp
- ✅ Salvo automaticamente no Firestore

---

## 🛠️ Tecnologias

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Firebase 10** (Firestore)
- **Lucide React** (ícones)
- Google Fonts: Playfair Display + Lato
