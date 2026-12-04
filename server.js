const http = require("http");
const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "users.json");

// ---------- helpers ----------
function readUsers() {
  const data = fs.readFileSync(DB_FILE, "utf-8");
  return data ? JSON.parse(data) : [];
}

function writeUsers(users) {
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

// the body arrives in chunks, so we collect them first
function getBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

// ---------- server ----------
const server = http.createServer(async (req, res) => {
  const parts = req.url.split("/"); // "/user/2" -> ["", "user", "2"]
  const id = parts[2];

  if (parts[1] !== "user") {
    return sendJson(res, 404, { message: "Route not found" });
  }

  try {
    // 4) GET /user
    if (req.method === "GET" && !id) {
      return sendJson(res, 200, readUsers());
    }

    // 5) GET /user/:id
    if (req.method === "GET" && id) {
      const user = readUsers().find((u) => u.id === Number(id));
      if (!user) return sendJson(res, 404, { message: "User not found" });
      return sendJson(res, 200, user);
    }

    // 1) POST /user
    if (req.method === "POST" && !id) {
      const { name, age, email } = await getBody(req);
      if (!name || !age || !email) {
        return sendJson(res, 400, { message: "name, age and email are required" });
      }
      const users = readUsers();
      if (users.some((u) => u.email === email)) {
        return sendJson(res, 409, { message: "Email already exists" });
      }
      const newId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      const newUser = { id: newId, name, age, email };
      users.push(newUser);
      writeUsers(users);
      return sendJson(res, 201, { message: "User added successfully", user: newUser });
    }

    // 2) PATCH /user/:id
    if (req.method === "PATCH" && id) {
      const { name, age, email } = await getBody(req);
      const users = readUsers();
      const index = users.findIndex((u) => u.id === Number(id));
      if (index === -1) return sendJson(res, 404, { message: "User not found" });

      if (email && users.some((u) => u.email === email && u.id !== Number(id))) {
        return sendJson(res, 409, { message: "Email already exists" });
      }
      if (name) users[index].name = name;
      if (age) users[index].age = age;
      if (email) users[index].email = email;
      writeUsers(users);
      return sendJson(res, 200, { message: "User updated successfully", user: users[index] });
    }

    // 3) DELETE /user/:id
    if (req.method === "DELETE" && id) {
      const users = readUsers();
      const index = users.findIndex((u) => u.id === Number(id));
      if (index === -1) return sendJson(res, 404, { message: "User not found" });
      users.splice(index, 1);
      writeUsers(users);
      return sendJson(res, 200, { message: "User deleted successfully" });
    }

    sendJson(res, 404, { message: "Route not found" });
  } catch (err) {
    sendJson(res, 500, { message: "Server error", error: err.message });
  }
});

server.listen(3001, () => console.log("Server running on port 3001"));