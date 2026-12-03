# Game9KPacMates

Online multiplayer Pac-Man for up to 4 mates. Peer-to-peer — it runs on any static host, including GitHub Pages.

- **Room codes**: the host creates a room and gets a 4-letter code (e.g. `WFTF`). Up to 3 friends join with that code. Friends can also join a race that's already running — they drop into a free corner without interrupting anyone, so nobody waits for the next round.
- **Join by QR code**: every screen carries a QR code — the home screen, the lobby, over the maze during a race (button in the HUD) and on the game-over card. Point a phone camera at it and the room opens on the phone, no typing needed. The lobby also keeps a copyable invite link.
- **Tiếng Việt / English**: the language toggle in the top corner switches the whole game between Vietnamese and English (menus, buttons, hints, "Ready?", errors and the reconnect messages). The choice is remembered on the device, and a Vietnamese browser starts in Vietnamese.
- **Link rooms**: share a link like https://syntblockchain.github.io/pacmates/mate and nobody needs a code. The first person to open it hosts and everyone else joins. If the host leaves, the next player takes over hosting (with the same name), so the room stays open while anyone is in it. If whoever holds the room can't be reached (a frozen tab still holding it, or a host on a network others can't connect to), players don't get stuck: everyone moves on to the same backup room automatically and still sees the room by its usual name. Any 2–16 letters, numbers or dashes work as a room name. Link rooms keep the lobby simple: just the player boxes and a **Start race with X players** button. Code rooms also show the code and a copyable invite link.
- **Embedding for many groups**: an app that embeds the game can give each group its own private room by passing its own session id: `https://syntblockchain.github.io/pacmates/?group=<session id>`. Everyone with the same id lands in the same room, different ids never meet, and ids can be any length or characters (they're hashed into a 4-letter room code). Plain `/mate` stays one shared room.
- **Lobby**: 4 player slots, each with that player's Pac-Man and a random 4-letter name. Your slot is marked `(YOU)`. Any player can start the game. While a race is running the lobby says so, and whoever joins drops into the running race.
- **Ready?**: each round opens with the Pac-Man theme (at half volume) while everyone waits on "Ready?" ("Sẵn sàng?" in Vietnamese). Nothing moves or animates until the jingle finishes (about 6 seconds), so all players start together.
- **Camera calls**: the camera button in the HUD (off by default) shares your webcam and mic over WebRTC with the other players, shown as small tiles over the maze during the race. Each pair of players holds one direct media connection; mates can mute any tile. Nothing is captured until you press the button, and pressing it again stops the camera and hangs up.
- **Camera views**: the eye button in the HUD picks how cameras are shown, remembered per device: the default **four quadrants inside the game screen** — each camera fills a quarter of the play screen, semi-transparent so the maze stays visible behind it, and clicks still reach the maze — the same four quadrants **below the game screen**, or **popups** floating over the maze — your own camera gets a yellow-framed popup tile too, so the popup view always shows your picture. Either corner layout gives one cell per player slot with name tag, mute button and a yellow frame on your own cell; empty slots keep their quadrant, so the layout never jumps.
- **Responsive layouts**: menus and option buttons adapt to phone, tablet and laptop: 2×2 lobby slots and a full-width chat sheet on phones, wider cards and larger QR frames on tablets, the 4-corner camera grid at its full size on laptops.
- **Host admin controls**: the host gets a "Room controls" panel (button in the lobby, shield icon in the HUD) with four optional switches for the room: **Camera** (video), **Voice** (mic), **Chat** and **Spotlight**. Every change is relayed to the room and enforced on each browser: camera off disables the camera button, voice off drops the mic track, chat off hides the chat button, spotlight off clears the marks. Only the host can flip them.
- **Room chat**: the floating chat button (under the language toggle) opens the room's chat on any screen, in the lobby or mid-race. The host relays messages (200 characters, last 60 kept) with an unread dot on the button; typing in the chat box never steers your Pac-Man.
- **Spotlight (highlight)**: click a Pac-Man during a race and the whole room sees a pulsing ring around them — useful for finding your teammate in the maze; click the marked player again to clear the mark. The host can switch spotlight off for the room.
- **Double-width arena**: two copies of the classic-style maze side by side (43×23 tiles), sharing a middle wall with six crossings, with one ghost house in the very centre. The half layout lives in [`public/maze.js`](public/maze.js); `buildWideLayout()` joins the copies and `CENTRE_HOUSE` is stamped in the middle.
- **4 spawn points**: Players 1–4 start in the outer corners of the arena. Each player's score panel sits in the matching corner.
- **Name bubbles**: each Pac-Man has its name floating above it in game. Yours is yellow with black text; everyone else's is black with white text.
- **Tunnels**: one-tile gaps at the exact centre of each outer wall join left ↔ right and top ↔ bottom. Go off one side and you come back on the other. Ghosts slow down in tunnels.
- **Ghosts**: they start together in the central house and leave one at a time. There are 4 ghosts for one player plus one per extra player (up to 7); someone joining mid-game brings the next ghost with them: red Blinky, pink Pinky, cyan Inky, orange Clyde, purple Sue, green Funky and grey Spunky (brown Tim is defined for an 8th). Each heads for its own patch of the maze, chases a different player, and has its own style: chasing, ambushing ahead, flanking, sneaking up from behind, wandering, patrolling or cutting players off.
- **Power pellets**: the 8 glowing green power pellets. Eating one turns the ghosts blue for 6 seconds. Eaten power pellets come back in the same spot 20 seconds later. While powered up you glow and can also eat other Pac-Men who aren't powered up; they go back to their corner without losing a life. Each ghost or player you eat in one power-up scores 200, 400, 800, then 1600 points.
- **Lives**: each player has 5 lives. After being caught you respawn in your corner and can't be caught for a moment. The game ends when all the regular dots are eaten or everyone is out.

## How it works

There is no game server. Game9KPacMates is peer-to-peer, so it runs on any static host, including GitHub Pages.

- The **host's browser** runs the game engine ([`public/engine.js`](public/engine.js)): positions, ghosts, scoring and a 30 FPS game loop. Other players only send their direction input, so their browsers can't move anyone or change scores.
- Players connect to the host over WebRTC using [PeerJS](https://peerjs.com/) ([`public/net.js`](public/net.js)). The room code maps to the host's PeerJS ID, and PeerJS's free cloud server only introduces players to each other. Game traffic goes directly between browsers.
- **The host staying alive**: the host pings every 2 seconds. A tab that freezes never closes its connections, so mates treat a stopped heartbeat as "host gone" and hand hosting over — the lowest-numbered player re-hosts first (staggered so they don't all collide), everyone else rejoins, and the room keeps its name. If the old host's PeerJS ID is still reserved on the matchmaking server for a while, players fall through in order to the same room's backup slots (`NAME_2`, `NAME_3`, `NAME_4` — the underscore can't appear in a typed room name, so those never clash) and still see the room as `NAME`. A game in progress goes back to the lobby after a handover, and the room closes when the last person leaves.
- **Camera calls ride the same connections**: net.js hands every player the room's PeerJS object, and players open direct MediaConnections to each other (smaller id dials, everyone answers) carrying camera video and audio.
- Some browser pairs and networks can't connect directly (e.g. Firefox ↔ Chrome, phones on mobile data, strict work networks), and video is easier to block than plain data. For those, add a free relay (TURN) server: sign up at [Metered Open Relay](https://www.metered.ca/tools/openrelay/) (20 GB/month free) and paste your credentials URL into `turnCredentialsUrl` in [`public/config.js`](public/config.js). Game traffic and camera calls stay end-to-end encrypted through the relay.

## Languages and QR codes

- [`public/i18n.js`](public/i18n.js) holds the English and Vietnamese dictionaries. The page's own strings use `t(key)`; strings produced by the engine and the network layer stay English there (so the logic and its tests stay language-free) and are translated for display with `msg(text)`. The language toggle, the `data-i18n` attributes and the reconnect/error messages all go through it.
- [`public/qrcode.js`](public/qrcode.js) is the vendored MIT [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) encoder; [`public/invite.js`](public/invite.js) turns a room code into the invite link and its QR code as a sharp SVG. Both are shared with the Node tests.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000. To play locally, create a room in one browser window and join with the code, the QR code or another window/device. An internet connection is still needed to reach the PeerJS service. Camera calls need a webcam and the browser's permission.

## Test

```bash
npm test
```

Covers the game engine, the invite links and QR codes, and the two language dictionaries.

## Deploy

Every push to `main` runs the tests and publishes the `public/` folder to GitHub Pages ([`.github/workflows/pages.yml`](.github/workflows/pages.yml)).

## Assets

Sprites and sounds are not included. See [`public/assets/README.md`](public/assets/README.md). Without them, the game uses vector graphics and synthesized sound effects.