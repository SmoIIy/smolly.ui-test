# smolly.ui | Test version

## hej :)

smolly.ui is a small website with an editor. You install it once, and then the business can change texts, images, opening hours and contact info in the browser later on.

This is a test version of the project, focused on the install process. The guide below takes you from an empty machine to a running site. You don't need to know the code.

## What you need

1. **Docker.** On Windows and Mac, install [Docker Desktop](https://docs.docker.com/get-started/get-docker/) and start it. On Linux, install Docker Engine with the Compose plugin.
2. **Three free ports:** 3000, 4321 and 5432. If another program uses one of them, stop it first.

## Step 1: Get the project

Either download it: click the green `Code` button at the top of this page, choose `Download ZIP`, and unzip it.

Or, if you have Git, clone it:

```powershell
git clone https://github.com/SmoIIy/smolly.ui-test.git
```

Open a terminal in the project folder, the one with `docker-compose.yml` in it. Run every command below there. On Windows, use PowerShell. In VS code click `Terminal` > `New terminal`

## Step 2: Make your settings file

The folder has an example file, `.env.example`. Copy it to a file called `.env`.

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

Mac and Linux:

```bash
cp .env.example .env
```

## Step 3: Fill in your settings

Open `.env` in a text editor and change these lines:

| Setting              | What to write                                                     |
| -------------------- | ----------------------------------------------------------------- |
| `DB_PASSWORD`        | A password for the database. You never type it anywhere else      |
| `BETTER_AUTH_SECRET` | A long random text, at least 32 characters. See the command below |
| `ADMIN_EMAIL`        | Your own email. It's your login to the editor                     |
| `ADMIN_PASSWORD`     | Your password for the editor, at least 8 characters               |

Nothing gets sent anywhere, so type whatever you want. Leave the other lines as they are.

To get a random text for `BETTER_AUTH_SECRET`, run this and copy what it prints:

```powershell
docker run --rm node:24-alpine node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 4: Start the project

```powershell
docker compose up -d --build
```

The first time takes a few minutes, because Docker builds everything. It's done when the last line ends with `site-1  Started`.

## Step 5: Check that it runs

```powershell
docker compose ps
```

You should see three lines: `db` and `api` say `Up ... (healthy)`, and `site` says `Up`.

## Step 6: Open the website and the editor

1. **Website:** open `http://localhost:4321` in your browser. The page is almost empty, because nothing is filled in yet. This is what the visitor would see
2. **Editor:** open `http://localhost:3000/admin` and log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from step 3.
3. **Fill in the pages:** click a page, write the texts, upload an image, and click `Gem`. Reload the website to see the change.
4. **Settings:** click `Indstillinger` to set the site's name, colours, opening hours and contact info.

## Step 7: Give the business its own login

1. In the editor, fill in `Opret bruger` with a name, email and a password, and click `Opret Bruger`.
2. Open an incognito or private window in your browser, and open `http://localhost:3000/admin` here. Log in with the newly created user. Note that the options are different.

The business can change texts, images, opening hours and contact info. It can't change the site's name, the company name or the colours.

## Stop and start again

Stop the project:

```powershell
docker compose down
```

Start it again:

```powershell
docker compose up -d
```

Your texts, images and logins are kept.

**Never add `-v`** to `docker compose down` unless you want to start over. `docker compose down -v` deletes all texts, images and logins.

## If something goes wrong

| What you see                                                          | What to do                                                                                                                                         |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ports are not available` when you start                              | Another program uses port 3000, 4321 or 5432. Stop it, and run step 4 again                                                                        |
| `dependency failed to start: container ... exited (1)` when you start | Run `docker compose logs api`. `Mangler env variables: ...` names the setting that is empty in `.env`. Fill it in, and run step 4 again            |
| You can't log in                                                      | Check the email and password in `.env`. If you changed them after the first start, the old ones still apply: the login is only made the first time |
| The website shows an old version after a change in the folder         | Run step 4 again. `--build` builds the new version                                                                                                 |
