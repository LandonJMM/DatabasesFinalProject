# DatabasesFinalProject


TODO:
- almost everything




Members functions:
- user registration
- profile management
- health history
- dashboard
- pt session scheduling
- grput class registration

Members data:
- ID
- name (first and last)
- birthdate
- regristraion date
- billing date?
- membership teir?
- contact info (phone and email?)
- password for login?


Trainer funcitons;
- set availability
- schedule view
- member lookup



Admin functions:
- room booking
- equipment maintence
- class management
- billing and payment




Needed data----
Person:
- name (first and last)
- birthdate?
- contact info?
- ID (should it be different types for just a num?)
- password for login?
- user type/ user permitions?
- gender? (should this be in the members?)

Members:
- member ID
- regristraion date
- billing date?
- membership teir?

Trainers: (is this needed?)
- trainer ID
- avaliability (need to decide how exactly to do this)

Admin: (id this needed?)
- admin ID

Billing records: (should this act as a ledger or as a state mechine? (i.e. every update is a new line or old lines are updated))
- bill ID
- member ID
- type of bill (membership bill, personal trainer bill, class bill)
- bill state (posted, paid)
- date (when this record what made)
- due date (can be null when the bill has been paid)
- amount (do I need to do tax here? probably best not to)

Rooms: 
- room number (ID)
- room name (can be null) (used for rooms like 'the gym')
- max occupancy 

Equipment:
- ID
- operational status (should only change with the addition of a maitnece log)

Maitnece log:
- equipment ID
- date
- type (maitnece request, fixed, delayed)
- notes (text feild for needed info)

Classes:
- class ID
- room ID
- trainer(s)
- time (date and time)
- member(s)

Health metrics: (needs to act somewhat like a ledger)
- height
- weight
- heart rate
- other? (what else might be needed?)
- date
- member ID (this and date are PK)

Health goals: (should this be sepret?)
- target body weight
- reducing body fat
- certain PR?
- Note: this might be better to just have as a TEXT area in the members table since it would allow for anything 





What do we need? 
- sessions (user interface)