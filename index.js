const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const HUBSPOT_TOKEN = process.env.HUBSPOT_ACCESS_TOKEN || '';
const OBJECT_TYPE = process.env.HUBSPOT_OBJECT_TYPE || 'contacts';

if (!HUBSPOT_TOKEN) {
  console.warn('Warning: HUBSPOT_ACCESS_TOKEN is not set. API calls will fail until you set it in .env');
}

function hubspotClient() {
  return axios.create({
    baseURL: 'https://api.hubapi.com',
    headers: {
      Authorization: `Bearer ${HUBSPOT_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
}

// Homepage - list CRM records
app.get('/', async (req, res) => {
  try {
    const client = hubspotClient();
    const resp = await client.get(`/crm/v3/objects/${OBJECT_TYPE}`, {
      params: { limit: 100, properties: ['name','aum','fund_type','crd_id'].join(',') }
    });
    const records = resp.data.results || [];
    res.render('homepage', { title: 'Homepage | Integrating With HubSpot I Practicum', records, objectType: OBJECT_TYPE });
  } catch (err) {
    console.error(err?.response?.data || err.message);
    res.render('homepage', { title: 'Homepage | Integrating With HubSpot I Practicum', records: [], error: err?.response?.data || err.message, objectType: OBJECT_TYPE });
  }
});

// Render the update/create form
app.get('/update-cobj', (req, res) => {
  res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum', objectType: OBJECT_TYPE });
});

// Handle form submit to create a new CRM record
app.post('/update-cobj', async (req, res) => {
  try {
    let properties = {};

    if (req.body.properties) {
      try {
        properties = JSON.parse(req.body.properties);
      } catch (e) {
        properties = { name: req.body.properties };
      }
    } else {
      if (req.body.name) {
        properties.name = req.body.name;
      }

      Object.keys(req.body).forEach(k => {
        if (k !== 'name' && k !== 'properties') {
          properties[k] = req.body[k];
        }
      });
    }

    const client = hubspotClient();
    await client.post(`/crm/v3/objects/${OBJECT_TYPE}`, { properties });
    res.redirect('/');
  } catch (err) {
    console.error(err?.response?.data || err.message);
    res.status(500).send('Error creating CRM record: ' + JSON.stringify(err?.response?.data || err.message));
  }
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
