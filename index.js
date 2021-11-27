const Discord = require("discord.js");
const client = new Discord.Client({disableEveryone: true})


client.on('message', message => { 

if (!message.guild) return; 

if (message.content === 'wara') { 
 if (!message.member.hasPermission("ADMINISTRATOR"))  return;
if (message.member.voiceChannel) { 

message.member.voiceChannel.join() 

.then(connection => { 


}) 

.catch(console.log); 

} else { 

message.reply('** پێویستە تۆ لە ڤۆیسەکە بیت **'); 

} 

} 

});


client.on("message" , message => {

if(message.channel.type === 'dm') {

if (message.content.startsWith("https://discord.gg/")) {
    
  message.author.send(`** ریکلامەکە کرا تۆش بیکە ، ئەگەر نەیکەیت ئێمەش رەشیدەکەینەوە.!** https://discord.gg/6ghxTTUNPk`) // لینکی سێرڤەری خۆت لیرە دابنی بە هەتا هەتای بێت
    
  client.channels.get("914050765373440000").send(`جۆینی ئەم سێرڤەرە بکەن
> By: <@${message.author.id}> ✅ 
${message.content}`)
}
    }
        })




client.on('ready', () => {
console.log(`ON ${client.guilds.size} Servers`);
console.log(`Logged in as ${client.user.tag}!`);
client.user.setGame(`ریکلام بۆمن بنێرە`) 
});




client.login("ODkzMTI3MTQ3MjgyMTA4NDk3.YVW7eQ.xOb8P_PspaLaLq48r1uV8-il-rw");// Token Lera Dane
