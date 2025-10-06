const TelegramBot = require('node-telegram-bot-api');

// === CONFIGURATION ===
const token = '8269231379:AAH1BG1yDOItZQbSG1FfCt9ddIIRWFmYWSw';           // Replace with your BotFather token
const channel = '@GALYTVSUPPORT';              // Your public channel username
const personalSupport = 'GALYTV'; // Replace with your personal Telegram username, e.g., GalyTVSupportTeam
// =====================

const bot = new TelegramBot(token, { polling: true });

// Handle /start command
bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;

  try {
    const member = await bot.getChatMember(channel, chatId);
    if (['member', 'administrator', 'creator'].includes(member.status)) {
      sendSupportLink(chatId);
    } else {
      sendJoinMessage(chatId);
    }
  } catch (e) {
    sendJoinMessage(chatId);
  }
});

// Handle callback button "J'ai déjà fait"
bot.on('callback_query', async (query) => {
  const chatId = query.message.chat.id;

  if (query.data === 'check_join') {
    try {
      const member = await bot.getChatMember(channel, chatId);
      if (['member', 'administrator', 'creator'].includes(member.status)) {
        sendSupportLink(chatId);
      } else {
        bot.sendMessage(chatId, `🚫 Vous devez encore rejoindre la chaîne : https://t.me/${channel.replace('@','')}`);
      }
    } catch (e) {
      bot.sendMessage(chatId, '⚠️ Impossible de vérifier l\'adhésion. Assurez-vous que le bot est administrateur de la chaîne.');
    }
  }
});

// Function to send join channel message
function sendJoinMessage(chatId){
  bot.sendMessage(chatId, '⚠️ Rejoignez d\'abord la communauté Galytv', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '📢 Rejoindre la communauté', url: `https://t.me/${channel.replace('@','')}` }],
        [{ text: '✅ J\'ai déjà fait', callback_data: 'check_join' }]
      ]
    }
  });
}

// Function to send link to personal support
function sendSupportLink(chatId){
  bot.sendMessage(chatId, '✅ Merci de vous être inscrit ! Cliquez ci-dessous pour contacter le support :', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '💬 Contacter le support', url: `https://t.me/${personalSupport}` }]
      ]
    }
  });
}

// Optional: log polling errors
bot.on('polling_error', (error) => {
  console.error('Polling Error:', error);
});
