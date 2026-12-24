# Kadal Raasa, preview 2: one long table

Website demo for Kadal Raasa, a seafood and non-veg restaurant in Karaikal, Kottucherry and Chidambaram. Made by WebFarm Technovate for the restaurant to review. It is not the official live website.

As you scroll, the camera moves along one long wooden table in morning sun and stops at seven dishes. After that come the sea animals, the full menu with prices, a WhatsApp order list, reviews and the three branches with their open or closed status.

## Open it

There is nothing to install or build. Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000. To put it online, use any static host (on Vercel: import the repo and choose "Other" as the framework).

## Where to change things

| What | File |
| --- | --- |
| Menu names and prices | `MENU` at the top of `app.js` |
| Dish text on the long table | the `dish` articles in `index.html` |
| WhatsApp order number | `wa.me/919677989602` in `app.js` |
| Branch address, phone, hours | the `br` articles in `index.html` (`data-h` holds the hours as minutes after midnight) |
| Colours and type | the top of `style.css` |
| Table film | `film/table-l` (laptop) and `film/table-p` (phone), played by `film.js` |

## Confirm with the restaurant before launch

- Current prices (these come from the printed menu card photo on Google)
- WhatsApp number for orders, and a phone number for Kottucherry
- Permission to use their Google photos
- The "4th branch" mentioned in one of their reels, which is not listed here

## Credits

- Dish, shop and kitchen photos: posted by Kadal Raasa on Google. The dishes in the film are 3D models made from those photos.
- Sunrise boats: [Renjith Tomy Pkm on Pexels](https://www.pexels.com/photo/fishermen-at-sea-during-sunrise-41387796/), Pexels licence.
- Sea animals: iNaturalist photos by moxostoma (seer fish), Sarka Masova (prawn), Dan Schofield (crab) and Bill Levine (trevally), CC BY 4.0, cut out and colour adjusted. The squid is public domain.
- Fonts: Anek by Ek Type, SIL Open Font License (`fonts/OFL.txt`).

`vercel.json` keeps this demo out of Google search. Remove the `X-Robots-Tag` lines when the real site goes live.

There is no music or sound on this site.
