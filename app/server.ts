import express from 'express';
import helmet from 'helmet';
import session from 'express-session';
import path from 'path';


import {authenticate, diasplayMain, displaySignUp, registerMember, displayAdmin, isAdmin, isTrainer, isMember, displayMaintenace, roombooking, displayRoomBooking, maintenaceLog, moveEquipment, displayTrainer, memberLookup, displayMember} from "./index"

const PORT = process.env.PORT || 3000
const app = express();

// const exphbs = require('express-handlebars');
// const hbs = exphbs.create({});
// hbs.handlebars.registerHelper('stockClass')

app.use(helmet());

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); //TODO: might mess up if both are here

app.use(
    session({ // TODO: make sure that this is all needed
        name: "sessionId",
        secret: process.env.SESSION_SECRET!,
        resave: false,
        saveUninitialized: false,
        cookie: {
            //httpOnly: true,
            //secure: process.env.NODE_ENV === "production", //TODO: is this needed
            //sameSite: "lax",
            maxAge: 1000*60*60 // TODO: update the age
        }
    })
);

// serve the user with the main page
app.get("/login", diasplayMain);
app.get("/main", diasplayMain);
app.get("", diasplayMain);

// allow the user to signup
app.get("/signup", displaySignUp)
app.post("/signup", registerMember);

//user must be authenticated to this section
app.post("/login", authenticate)

// member pages
app.use(isMember);
app.get("/member", displayMember);

// trainer pages
app.use(isTrainer);
app.get("/trainer", displayTrainer);
app.get("/memberLookup", memberLookup)

// admin pages
app.use(isAdmin);
app.get("/admin", displayAdmin);
app.get("/roombooking", displayRoomBooking);
app.post("/roombooking", roombooking)
app.get("/maintenace", displayMaintenace)
app.post("/maintenacelog", maintenaceLog)
app.post("/moveequipment", moveEquipment)



app.listen(PORT, ()=> {
    // TODO: error handaling
    console.log(`Server listening on port: ${PORT} CNTL:-C to stop`)
    console.log(`To Test:`)
    // console.log('user: admin password: admin')
    // console.log('user: guest password: guest')
    console.log(`http://localhost:${PORT}/main`)
});

