import { App } from "@slack/bolt";
import { config } from "dotenv";
import { time, timeLog } from "node:console";
import { randomInt } from "node:crypto";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async({event, say, client}) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            let msg = await say(`hey <@${event.user}>, welcome to this quacking awesome channel`);
            client.reactions.add({channel: event.channel, name: "thumbsup", timestamp: msg.ts!, token: `${process.env.SLACK_BOT_TOKEN}`})
        }
    });
    
    app.event('member_left_channel', async({event, say}) => {
        if(event.channel == process.env.CHANNEL_ID!) {
            await say(`Someone left the channel`);
        }
    });

    app.command('/coin-flip-duck', async({command, ack, respond}) => {
        await ack();

        let a_amount = randomInt(2);

        if (a_amount%2==1){
            await respond(`heads`);
        }else{
            await respond(`tails`);
        }
    });

    app.command('/quack-looong', async({command, ack, respond}) => {
        await ack();

        let a_amount = randomInt(30);
        let as = "a".repeat(a_amount);

        await respond(`Qu` + `${as}` + `ck`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('The slack bot is running');
})();