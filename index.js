// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});



// Timestamp microservice
function timestampHandler(req, res) {
  var param = req.params.date;
  var date;

  if (param === undefined || param === '') {
    date = new Date();
  } else if (/^-?\d+$/.test(param)) {
    // purely numeric string -> milliseconds since epoch
    date = new Date(Number(param));
  } else {
    date = new Date(param);
  }

  res.set('Cache-Control', 'no-store');

  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({ unix: date.getTime(), utc: date.toUTCString() });
}

// empty date parameter (/api and /api/) -> current time
app.get("/api", timestampHandler);
app.get("/api/", timestampHandler);
app.get("/api/:date", timestampHandler);

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
