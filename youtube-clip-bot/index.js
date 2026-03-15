const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs-extra');
const path = require('path');
const monitorManager = require('./monitorManager');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const CHANNELS_FILE = path.join(__dirname, 'channels.json');

app.use(cors());
app.use(bodyParser.json());

// Load channels and start monitors
async function init() {
    const data = await fs.readJson(CHANNELS_FILE).catch(() => ({ channels: [] }));
    data.channels.forEach(ch => {
        monitorManager.addChannel(ch.url, ch.name);
    });
}

// API Endpoints
app.get('/api/channels', (req, res) => {
    const statuses = monitorManager.getStatus();
    res.json(statuses);
});

app.post('/api/channels', async (req, res) => {
    const { url, name } = req.body;
    if (!url || !name) return res.status(400).json({ error: 'Missing url or name' });

    const data = await fs.readJson(CHANNELS_FILE).catch(() => ({ channels: [] }));
    if (data.channels.find(c => c.url === url)) {
        return res.status(400).json({ error: 'Channel already exists' });
    }

    data.channels.push({ url, name });
    await fs.writeJson(CHANNELS_FILE, data);
    
    monitorManager.addChannel(url, name);
    res.json({ success: true });
});

app.delete('/api/channels', async (req, res) => {
    const { url } = req.body;
    const data = await fs.readJson(CHANNELS_FILE).catch(() => ({ channels: [] }));
    data.channels = data.channels.filter(c => c.url !== url);
    await fs.writeJson(CHANNELS_FILE, data);
    
    monitorManager.removeChannel(url);
    res.json({ success: true });
});

// Serve static files from clips directory
app.use('/clips', express.static(path.join(__dirname, 'clips')));

app.listen(PORT, () => {
    console.log(`[Server] Backend running on http://localhost:${PORT}`);
    init();
});
