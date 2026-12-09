// const url = require('url')
// const fs = require('fs')
// const http = require('http')
// const { response } = require('express')
// const { type } = require('os')
// sqlite3 = require('sqlite3').verbose() //verbose provides more detailed stack trace
//const db = new sqlite3.Database('data/db_UserAndFActs')


import { ADMIN, MEMBER, NoInstanceError, SessionError, TRAINER } from './defs'
import { User } from '../models/user';
import { Member } from '../models/member';
import { Admin } from '../models/admin';
import { Trainer } from '../models/trainer';
import { Equipment, MaintenaceLog } from '../models/maintenance';
import { Session, Room, Class } from '../models/room'

// TODO: update everything to be working with this version

export function isMember(request: any, response: any, next: any) {
    try {
        const id = request.session.user_id;
        if (!Member.isMember(id)) { // TODO: update to be member
            throw new Error("Not authorized");
        }

        next();
    } catch (error) {
        return response.status(401).json({ //TODO: proper status
            message: "Not authorized" //TODO: send user to login screen
        });
    }
}

export function isTrainer(request: any, response: any, next: any) {
    try {
        const id = request.session.user_id;
        if (!Trainer.isTrainer(id)) { // TODO: update to be trainer
            throw new Error("Not authorized");
        }

        next();
    } catch (error) {
        return response.status(401).json({ //TODO: proper status
            message: "Not authorized" //TODO: send user to login screen
        });
    }
}

export function isAdmin(request: any, response: any, next: any) {
    try {
        const id = request.session.user_id;
        if (!Admin.isAdmin(id)) {
            throw new Error("Not authorized");
        }

        next();
    } catch (error) {
        return response.status(401).json({ //TODO: proper status
            message: "Not authorized" //TODO: send user to login screen
        });
    }
}

export async function authenticate(request: any, response: any, next: any) {
    const {email, password} = request.body;
    
    try {
        const email = request.body.email;
        const password = request.body.password;

        const success = await User.login(email, password);
        if (!success) throw new NoInstanceError(""); // user doesn't exist

        const userId: number = await User.getId(email);
        const userType = await User.getUserType(userId);

        request.session.regenerate((error: any) => {
            if (error) {
                throw error as SessionError;
            }

            request.session.user_id = userId;
            request.session.save((error: any) => {
                if (error) {
                    throw error as SessionError;
                }
            });

            if (userType == ADMIN) {
                response.redirect("/admin");
            }else if (userType == TRAINER) {
                response.redirect("/trainer");
            }else if (userType == MEMBER) {
                response.redirect("/member");
            }
        });

    } catch (error) { //update to have multiple types
        let status: number;
        let messageText: string;
        if (error instanceof NoInstanceError) {
            status = 401;
            messageText = "Invalid username or password"; // TODO: make this work better
        }else if (error instanceof SessionError) {
            status = 500;
            messageText = "Session Error";
        }else {
            status = 401; // TODO: update
            console.log("Unkown Error: ", error);
            messageText = "Unknown Error";
        }
        return response.status(status).json({
            message: messageText
        });
    }
};


export function diasplayMain(request: any, response: any, next: any) {
    response.render('main');
}

export function displaySignUp(request: any, response: any, next: any) {
    response.render('signup');
}

export function displayMember(request: any, response: any, next: any) {
    response.render('member');
}

export function registerMember(request: any, response: any, next: any) {
    try {
        const fName = request.body.firstName;
        const lName = request.body.lastName;
        const email = request.body.email;
        const birthdate = request.body.birthdate;
        const gender = request.body.gender;
        const pass1 = request.body.password;
        const pass2 = request.body.password2;

        if (pass1 != pass2) {
            response.render('signup', {
                message: "passwords must match"
            })
        }
        
        Member.register(
            fName,
            lName,
            email,
            pass1,
            birthdate,
            gender
        )

        response.redirect("/login");
        
    } catch (error) {
        response.render('signup', {
            message: "passwords must match"
        })
        console.log("Error while registering user.");
        // TODO
    }
}

export function displayAdmin(request: any, response: any, next: any) {
    response.render('admin');
}

export async function displayMaintenace(request: any, response: any, next: any) {
    const equipment = await Equipment.getStatus();
    const logs = await MaintenaceLog.getLogs();
    
    response.render('maintenace', {
        equipment: equipment,
        logs: logs
    })
}

export function displayRoomBooking(request: any, response: any, next: any) {
    response.render('roombooking');
}

export async function roombooking(request: any, response: any, next: any)  {
    const roomNumber = request.body.roomNumber;
    const startTime = new Date(request.body.startTime);
    const endTime = new Date(request.body.endTime);
    const choice = request.body.choice;

    let result: boolean;
    if (choice == "session") {
        result = await Session.bookRoom(
            roomNumber,
            startTime,
            endTime
        );
    }else if (choice == "class"){
        result = await Class.bookRoom(
            roomNumber,
            startTime,
            endTime
        );
    }else {
        console.log("Did not get expected chioce val");
        return;
    }

    let message;
    if (result) {
        message = "Booked room "+ roomNumber + " for a "+ choice;
    }else {
        message = "Failed to book room (overlaping timeslot)";
    }

    response.render('roombooking', {
        message: message
    });
}

export async function maintenaceLog(request: any, response: any, next: any) {
    const adminId = request.session.user_id;
    const id = Number(request.body.equipmentId);
    const logType = request.body.logType;
    const notes = request.body.notes;

    await MaintenaceLog.addLog(adminId, id, logType, notes);
    displayMaintenace(request, response, next);
}

export async function moveEquipment(request: any, response: any, next: any) {
    const id = Number(request.body.moveEquipmentId);
    const roomNum = request.body.newRoomNumber;
    Equipment.moveRoom(id, roomNum);
    
    await displayMaintenace(request, response, next);
}

export async function displayTrainer(request: any, response: any, next: any) {
    const id = Number(request.session.user_id);
    const schedule = await Trainer.viewSchedule(id);

    response.render('trainer', {
        schedule: schedule
    })

}

export function memberLookup(request: any, response: any, next: any) {
    const id = Number(request.session.user_id);

}