const amqp = require('amqplib');
const readline = require('readline');

const queue = 'chat_queue';

async function startChat() {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: false });

    // Tạo readline interface
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    // Hàm lắng nghe tin nhắn RabbitMQ
    channel.consume(queue, (msg) => {
        if (msg) {
            const text = msg.content.toString();
            // Xóa dòng nhập hiện tại và hiển thị tin nhắn mới
            process.stdout.clearLine();
            process.stdout.cursorTo(0);
            console.log(`[Received] ${text}`);
            rl.prompt(true); // hiện lại prompt
        }
    }, { noAck: true });

    console.log("Chat started! Type your messages below.");

    // Hàm gửi tin nhắn
    rl.setPrompt('You: ');
    rl.prompt();

    rl.on('line', (line) => {
        if (line.trim() !== '') {
            channel.sendToQueue(queue, Buffer.from(line.trim()));
            console.log(`[You] Sent: ${line.trim()}`);
        }
        rl.prompt();
    });
}

startChat().catch(console.error);
