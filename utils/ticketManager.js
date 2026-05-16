const fs = require('fs');
const path = require('path');

const ticketsPath = path.join(__dirname, '../data/tickets.json');

function initializeTickets() {
  if (!fs.existsSync(ticketsPath)) {
    fs.writeFileSync(ticketsPath, JSON.stringify({ tickets: [] }, null, 2));
  }
}

function getTickets() {
  initializeTickets();
  const data = fs.readFileSync(ticketsPath, 'utf8');
  return JSON.parse(data).tickets || [];
}

function hasOpenTicket(userId) {
  const tickets = getTickets();
  return tickets.some(t => t.userId === userId && t.open);
}

function createTicket(userId, category, channelId) {
  const tickets = getTickets();
  const ticket = {
    id: Date.now().toString(),
    userId,
    category,
    channelId,
    open: true,
    createdAt: new Date().toISOString()
  };
  tickets.push(ticket);
  fs.writeFileSync(ticketsPath, JSON.stringify({ tickets }, null, 2));
  return ticket;
}

function closeTicket(channelId) {
  let tickets = getTickets();
  tickets = tickets.map(t => {
    if (t.channelId === channelId) {
      t.open = false;
      t.closedAt = new Date().toISOString();
    }
    return t;
  });
  fs.writeFileSync(ticketsPath, JSON.stringify({ tickets }, null, 2));
}

function getTicketByChannel(channelId) {
  const tickets = getTickets();
  return tickets.find(t => t.channelId === channelId);
}

module.exports = {
  initializeTickets,
  getTickets,
  hasOpenTicket,
  createTicket,
  closeTicket,
  getTicketByChannel
};
