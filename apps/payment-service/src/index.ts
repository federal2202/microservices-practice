import { serve } from '@hono/node-server'
import { time } from 'console'
import { Hono } from 'hono'
import { uptime } from 'process'
import { clerkMiddleware, getAuth } from '@hono/clerk-auth'
import { shouldBeUser } from './middleware/authMIddleware.js'


const app = new Hono()
app.use('*', clerkMiddleware())


app.get('/health', (c) => {
  return c.json({
    status: "ok",
    uptime: process.uptime(),
    time: Date.now()
  })
})
app.get('/test', shouldBeUser, (c) => {
  

  return c.json({
    message: 'Payment service is authenticated!',
    userId: c.get('userId')
  })
})


const start = async () => {
  try {
    serve({
      fetch: app.fetch,
      port: 8002
    }, (info) => {
      console.log(`payment service is running on http://localhost:${info.port}`)
    })
  } catch (error) {
    console.error('Error starting the server:', error)
    process.exit(1)
  }
}


start()

