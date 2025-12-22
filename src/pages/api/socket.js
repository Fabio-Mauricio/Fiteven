
import { Server } from "socket.io";
import { PrismaClient } from '../../generated/prisma/client'

const prisma = global.__prisma || new PrismaClient();
if (!global.__prisma) global.__prisma = prisma;

async function getEntity(id) {
  if (typeof id !== "number") id = Number(id);
  if (!Number.isInteger(id)) return { role: null, entity: null };

  const user = await prisma.user.findUnique({ where: { id } });
  if (user) return { role: "user", entity: user };

  const expert = await prisma.expert.findUnique({ where: { id } });
  if (expert) return { role: "expert", entity: expert };

  return { role: null, entity: null };
}

export default async function handler(req, res) {
  const server = req.socket?.server;
  if (!server) {
    console.error("No server object on req.socket.server");
    res.status(500).end("No server object");
    return;
  }

  if (!server.io) {
    console.log("Iniciando Socket.IO...");
    const io = new Server(server, {
      path: "/api/socket",
      cors: { origin: "*" },
    });
    server.io = io;

    io.on("connection", (socket) => {
      console.log("🔥 Conexão:", socket.id);

  socket.on("sendMessage", async ({ chatId, senderId, content }) => {
    try {
      if (!chatId || !senderId || !content) {
        console.error("Dados inválidos no sendMessage:", { chatId, senderId, content });
        return;
      }

      const chat = await prisma.chat.findUnique({
  where: { id: chatId },
  include: { participants: true }
})

console.log(chat.participants)

const participants = await prisma.chatParticipant.findMany({
  where: { chatId }
})

if (participants.length < 2) {
  throw new Error('Chat não possui dois participantes')
}

const senderParticipant = participants.find(
  p => p.userId === senderId || p.expertId === senderId
)

if (!senderParticipant) {
  throw new Error("Sender não é participant deste chat")
}

const receiverParticipant = participants.find(
  p => p.id !== senderParticipant.id
)

if (!receiverParticipant) {
  throw new Error("Receiver não encontrado")
}

      const newMessage = await prisma.message.create({
  data: {
    chatId,
    senderParticipantId: senderParticipant.id,
    receiverParticipantId: receiverParticipant.id,
    content
  },
  include: {
    sender: {
      include: {
        user: true,
        expert: true
      }
    }
  }
})


      io.to(`chat_${chatId}`).emit("newMessage", newMessage);

      console.log("Mensagem enviada:", newMessage);

    } catch (err) {
      console.error("Erro no sendMessage:", err);
    }
  });


      socket.on("createChat", async (payload) => {
        console.log("createChat recebido:", JSON.stringify(payload));

        try {
    
          if (!payload || payload.senderId == null || payload.receivedId == null) {
            socket.emit("chatError", { error: "senderId e receivedId são obrigatórios" });
            console.log("-> payload inválido", payload);
            return;
          }

          const senderId = Number(payload.senderId);
          const receivedId = Number(payload.receivedId);

          if (!Number.isInteger(senderId) || !Number.isInteger(receivedId)) {
            socket.emit("chatError", { error: "IDs precisam ser inteiros" });
            console.log("-> ids inválidos", { senderId, receivedId });
            return;
          }

          const sender = await getEntity(senderId);
          const receiver = await getEntity(receivedId);

          console.log("-> tipos detectados:", { senderRole: sender.role, receiverRole: receiver.role });

          if (!sender.role || !receiver.role) {
            socket.emit("chatError", { error: "sender ou receiver não encontrados" });
            console.log("-> entidades não encontradas", { sender, receiver });
            return;
          }

          
          const allowed =
            (sender.role === "user" && receiver.role === "expert") ||
            (sender.role === "expert" && receiver.role === "user") ||
            (sender.role === "expert" && receiver.role === "expert");

          console.log("-> allowed:", allowed);

          if (!allowed) {
            socket.emit("chatError", { error: "Conexão não permitida (user↔user proibido)" });
            console.log("-> conexão proibida por regra");
            return;
          }


          const senderCondition = sender.role === "user"
            ? { userId: sender.entity.id }
            : { expertId: sender.entity.id };

          const receiverCondition = receiver.role === "user"
            ? { userId: receiver.entity.id }
            : { expertId: receiver.entity.id };

         
          let chat = await prisma.chat.findFirst({
            where: {
              AND: [
                { participants: { some: senderCondition } },
                { participants: { some: receiverCondition } }
              ]
            },
            include: { participants: true, messages: { orderBy: { createdAt: "desc" }, take: 1 } }
          });

          if (chat) {
            console.log("-> chat já existe:", chat.id);
            socket.join(`chat-${chat.id}`);
            socket.emit("chatCreated", chat);
            return;
          }


          const participantsData = [
            sender.role === "user" ? { userId: sender.entity.id } : { expertId: sender.entity.id },
            receiver.role === "user" ? { userId: receiver.entity.id } : { expertId: receiver.entity.id }
          ];

          chat = await prisma.chat.create({
            data: {
              participants: {
                create: participantsData
              }
            },
            include: { participants: true, messages: { orderBy: { createdAt: "desc" }, take: 1 } }
          });

          console.log("-> chat criado:", chat.id, "participants:", chat.participants.map(p => ({ id: p.id, userId: p.userId, expertId: p.expertId })));
          socket.join(`chat-${chat.id}`);
          socket.emit("chatCreated", chat);

        } catch (err) {
          console.error("Erro em createChat:", err && (err.stack || err.message || err));
          socket.emit("chatError", { error: "Erro interno ao criar chat" });
        }
      });

      socket.on("disconnect", () => {
        console.log("Usuário desconectou:", socket.id);
      });
    });
  } else {

  }

  res.end();
}
