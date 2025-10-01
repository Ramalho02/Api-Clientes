import {FastifyInstance, FastifyPluginOptions, Fastifyrequest, FastifyReply} from "fastify"
import type FastifyRequest = require("fastify")

export async function routes(fastify: FastifyInstance, options: FastifyPluginOptions) {

fastify.get("/teste", async(request: FastifyRequest, reply: FastifyReply) => {

return {ok: true}

})

}