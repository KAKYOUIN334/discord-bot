const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log("起きた");
});

client.on("messageCreate", msg => {
  if (msg.content === "足立") {
    msg.reply("唐揚げｱｱｱｱｧｧｧｰｰｰｰwww");
  }
});

client.login(process.env.DISCORD_TOKEN);
