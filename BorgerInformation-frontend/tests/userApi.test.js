import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})
const { register } = await server.ssrLoadModule('/src/Api/userApi.js')

after(() => server.close())

test('shows a useful message when the email is already registered', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 409 }))
  await assert.rejects(register({}), {
    message: 'Der findes allerede en bruger med den e-mailadresse.',
  })
})

test('shows the validation message returned by the backend', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json(
    { message: 'Password must be at least 8 characters' },
    { status: 400 },
  ))
  await assert.rejects(register({}), {
    message: 'Password must be at least 8 characters',
  })
})

test('does not expose unexpected server error details', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('internal details', { status: 500 }))
  await assert.rejects(register({}), {
    message: 'Kunne ikke oprette bruger (fejl 500). Prøv igen senere.',
  })
})
