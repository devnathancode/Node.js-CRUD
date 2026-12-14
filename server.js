const http = require('http');
const { randomUUID } = require('crypto');

const users = [];

const server = http.createServer((req, res) => {
  if (req.url === '/users') {
    if (req.method === 'GET') {
      return res.end(JSON.stringify(users));
    }
    if (req.method === 'POST') {
      req
        .on('data', (data) => {
          const dataUser = JSON.parse(data);

          const user = {
            id: randomUUID(),
            ...dataUser,
          };

          users.push(user);
        })
        .on('end', () => {
          return res.end(JSON.stringify(users));
        });
    }
  }

  if (req.url.startsWith('/users')) {
    if (req.method === 'PUT') {
      let newDataUser;

      const id = req.url.slice('/users/'.length);

      const index = users.findIndex((user) => user.id === id);

      req
        .on('data', (data) => {
          newDataUser = JSON.parse(data);

          if (index === -1) {
            return res.end('usuario inexistente');
          } else {
            users[index] = {
              id,
              ...users[index],
              ...newDataUser,
            };
          }
        })
        .on('end', () => {
          if (index === -1) {
            return;
          }
          return res.end(JSON.stringify(users[index]));
        });
    }
  }

  if (req.url.startsWith('/users')) {
    if (req.method === 'DELETE') {
      const id = req.url.slice('/users/'.length);

      const index = users.findIndex((user) => user.id === id);

      if (index === -1) {
        return res.end('usuario inexistente');
      }

      users.splice(index, 1);

      return res.end('usuario deletado');
    }
  }
});

server.listen(4000, () => console.log('server is runnig on PORT 4000'));
