import { Server } from "socket.io"
import { User } from "../models/user.model.js";


let connections = {}
let messages = {}
let timeOnline = {}
let authorizedUsers = {}

export const connectToSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
            allowedHeaders: ["*"],
            credentials: true
        }
    });


    io.on("connection", async (socket) => {

        console.log("User attempting to connect:", socket.id)

        // Verify authorization on connection
        const token = socket.handshake.auth.token;
        const username = socket.handshake.auth.username;

        // Check if token and username are provided
        if (!token || !username) {
            console.log("Unauthorized connection attempt - missing credentials");
            socket.emit("unauthorized", { message: "Token and username are required" });
            socket.disconnect();
            return;
        }

        try {
            // Verify token in database
            const user = await User.findOne({ token: token, username: username });
            
            if (!user) {
                console.log("Unauthorized connection attempt - invalid token");
                socket.emit("unauthorized", { message: "Invalid or expired token" });
                socket.disconnect();
                return;
            }

            // Store authorized user info
            authorizedUsers[socket.id] = {
                username: user.username,
                name: user.name,
                token: token
            };

            console.log("Authorized user connected:", user.username);

        } catch (error) {
            console.log("Authorization verification failed:", error);
            socket.emit("unauthorized", { message: "Authorization failed" });
            socket.disconnect();
            return;
        }

        socket.on("join-call", (path) => {
            // Only allow authorized users to join
            if (!authorizedUsers[socket.id]) {
                socket.emit("unauthorized", { message: "Not authorized to join call" });
                return;
            }

            if (connections[path] === undefined) {
                connections[path] = []
            }
            connections[path].push(socket.id)

            timeOnline[socket.id] = new Date();

            // connections[path].forEach(elem => {
            //     io.to(elem)
            // })

            for (let a = 0; a < connections[path].length; a++) {
                io.to(connections[path][a]).emit("user-joined", socket.id, connections[path])
            }

            if (messages[path] !== undefined) {
                for (let a = 0; a < messages[path].length; ++a) {
                    io.to(socket.id).emit("chat-message", messages[path][a]['data'],
                        messages[path][a]['sender'], messages[path][a]['socket-id-sender'])
                }
            }

        })

        socket.on("signal", (toId, message) => {
            io.to(toId).emit("signal", socket.id, message);
        })

        socket.on("chat-message", (data, sender) => {

            const [matchingRoom, found] = Object.entries(connections)
                .reduce(([room, isFound], [roomKey, roomValue]) => {


                    if (!isFound && roomValue.includes(socket.id)) {
                        return [roomKey, true];
                    }

                    return [room, isFound];

                }, ['', false]);

            if (found === true) {
                if (messages[matchingRoom] === undefined) {
                    messages[matchingRoom] = []
                }

                messages[matchingRoom].push({ 'sender': sender, "data": data, "socket-id-sender": socket.id })
                console.log("message", matchingRoom, ":", sender, data)

                connections[matchingRoom].forEach((elem) => {
                    io.to(elem).emit("chat-message", data, sender, socket.id)
                })
            }

        })

        socket.on("disconnect", () => {
            // Clean up authorized user data
            if (authorizedUsers[socket.id]) {
                console.log("Authorized user disconnected:", authorizedUsers[socket.id].username);
                delete authorizedUsers[socket.id];
            }

            var diffTime = Math.abs(timeOnline[socket.id] - new Date())

            var key

            for (const [k, v] of JSON.parse(JSON.stringify(Object.entries(connections)))) {

                for (let a = 0; a < v.length; ++a) {
                    if (v[a] === socket.id) {
                        key = k

                        for (let a = 0; a < connections[key].length; ++a) {
                            io.to(connections[key][a]).emit('user-left', socket.id)
                        }

                        var index = connections[key].indexOf(socket.id)

                        connections[key].splice(index, 1)


                        if (connections[key].length === 0) {
                            delete connections[key]
                        }
                    }
                }

            }


        })


    })


    return io;
}

