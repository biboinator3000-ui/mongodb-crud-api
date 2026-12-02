# CRUD API — Express + MongoDB (Mongoose)

REST API სამი რესურსით: **მომხმარებლები**, **პროექტები** და **დავალებები (tasks)**. ყველა მონაცემი ინახება MongoDB-ში.

## სტრუქტურა

```
server.js            — Express აპი, MongoDB-სთან კავშირი
models/User.js       — მომხმარებლის სქემა
models/Project.js    — პროექტის სქემა (owner → User)
models/Task.js       — დავალების სქემა (project → Project, assignee → User)
routes/users.js      — /api/users CRUD
routes/projects.js   — /api/projects CRUD
routes/tasks.js      — /api/tasks CRUD
utils/handleError.js — საერთო შეცდომების დამუშავება (400 / 404 / 409 / 500)
```

## გაშვება

1. დააინსტალირეთ ფექიჯები:
   ```
   npm install
   ```
2. შექმენით `.env` ფაილი `.env.example`-ის მიხედვით და ჩასვით თქვენი MongoDB Atlas-ის connection string:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/
   DB_NAME=Portfolio
   PORT=3001
   ```
3. გაუშვით სერვერი:
   ```
   npm start
   ```
   ან ცვლილებებზე ავტომატური გადატვირთვით: `npm run dev`

## ენდპოინტები

თითოეულ რესურსს აქვს ერთნაირი მეთოდები:

| მეთოდი | მისამართი | აღწერა |
|---|---|---|
| GET | `/api/<resource>` | ყველა ჩანაწერი |
| GET | `/api/<resource>/:id` | ერთი ჩანაწერი |
| POST | `/api/<resource>` | დამატება |
| PUT | `/api/<resource>/:id` | სრული ჩანაცვლება |
| PATCH | `/api/<resource>/:id` | ნაწილობრივი განახლება |
| DELETE | `/api/<resource>/:id` | წაშლა |

`<resource>` = `users`, `projects` ან `tasks`.

ფილტრები:
- `GET /api/projects?status=active`
- `GET /api/tasks?project=<projectId>&completed=false`

## ველები

**User** — `firstName`*, `lastName`*, `email`* (უნიკალური), `age`, `position`

**Project** — `title`*, `description`, `status` (`planned` | `active` | `completed`), `owner` (User id), `technologies` (მასივი)

**Task** — `title`*, `completed`, `priority` (`low` | `medium` | `high`), `dueDate`, `project` (Project id), `assignee` (User id)

\* სავალდებულო ველი

## მაგალითები

```http
POST /api/users
Content-Type: application/json

{ "firstName": "ნინო", "lastName": "ბერიძე", "email": "nino@example.com", "age": 22 }
```

```http
POST /api/projects
Content-Type: application/json

{ "title": "პორტფოლიო საიტი", "owner": "<userId>", "technologies": ["node", "express"] }
```

```http
PATCH /api/tasks/<taskId>
Content-Type: application/json

{ "completed": true }
```

## სტატუს კოდები

- `200` — წარმატება
- `201` — შეიქმნა
- `400` — ვალიდაციის შეცდომა ან არასწორი id
- `404` — ჩანაწერი ვერ მოიძებნა
- `409` — ასეთი email უკვე არსებობს
- `500` — სერვერის შეცდომა
