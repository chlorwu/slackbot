import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.message('love', async ({ message, say }) => {
    await say(`that's right! love is the answer! <3`);
});

app.command('/compliment', async ({ command, ack, say }) => {
    await ack();

    const compliments = [
        "you have a strong and sensitive personal nature",
        "you will make a name for youself",
        "you have the ability to work creatively with others",
        "you are beautiful in endless ways",
        "you can do great things"
    ];

    const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)] ?? "you can do great things";
    await say(randomCompliment);
});

(async () => {
    app.event('member_joined_channel', async({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`salutations, <@${event.user}>!!`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your Slack bot is running!');
})();