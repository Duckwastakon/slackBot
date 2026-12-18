import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async({event, say}) => {
        app.logger.info(event.channel);
        if (event.channel === process.env.CHANNEL_ID!) {
            app.logger.info('received event');
            await say(`hey <@${event.user}>, welcome to this quacking awesome channel`);
        }
    });
    
    app.event('member_left_channel', async({event, say}) => {
        if(event.channel == process.env.CHANNEL_ID!) {
            await say(`Someone left the channel`);
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('The slack bot is running');
})();