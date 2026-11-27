const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../app');

test('Homepage should return application details', async (t) => {
    const server = http.createServer(app);

    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', resolve);
    });

    t.after(() => server.close());

    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}/`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, 'running');
});

test('Health endpoint should return healthy status', async (t) => {
    const server = http.createServer(app);

    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', resolve);
    });

    t.after(() => server.close());

    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}/health`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, 'healthy');
});
