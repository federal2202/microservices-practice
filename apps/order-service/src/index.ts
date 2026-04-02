import Fastify from 'fastify';


const fastify = Fastify();


fastify.get("/", async (request, reply)=> {
   return reply.status(200).send({
        status: "ok",
        uptime: process.uptime(),
        time: Date.now()
    })
})

const start = async () => {
    try {
        await fastify.listen({ port: 8001 });
        fastify.log.info(`Order service is running on port 8001`);
   } catch (err)  {
     fastify.log.error(err);
     process.exit(1);
   }
}




start();
