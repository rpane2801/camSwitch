import { Client, GatewayIntentBits } from "discord.js";
import robot from "@jitsi/robotjs";
import "dotenv/config";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});


const commandMap = {
    "!next": "right",
    "!prev": "left"
};

let lastPressed = 0;
const COOLDOWN = 150;

function withCooldown(key) {
    const now = Date.now();
    if (now - lastPressed < COOLDOWN) return false;
    lastPressed = now;
    robot.keyTap(key);
    return true;
}

client.on("messageCreate", async (msg) => {
    if (msg.author.bot) return;
    if (msg.channel.id !== process.env.CHANNEL) return;

    const key = commandMap[msg.content.trim().toLowerCase()];
    if(!key) return;

    if (withCooldown(key)) {
        msg.react("👍");
    }
});

client.once("ready", () => {
  console.log(`Bot is online as ${client.user.tag}`);
  console.log(`Watching channel: ${CHANNEL}`);
})

client.login(process.env.DISCORD_TOKEN);