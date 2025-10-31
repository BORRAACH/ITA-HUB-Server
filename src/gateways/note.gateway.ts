import { Injectable, Logger } from "@nestjs/common";
import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { Note } from "src/entities/note.entity";

@WebSocketGateway({
  cors: {
    origin: "*"
  }
})

@Injectable()
export class NoteGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger("NoteGateway")

  afterInit(server: any) {
    this.logger.log("WebSocket initialized")
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`)
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`)
  }

  broadcastNotes(notes: Note[] | null) {
    this.server.emit("notesUpdated", notes)
  }
}
