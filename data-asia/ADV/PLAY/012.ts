import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "_のセレビィ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミラクルヒール" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613917,
				cardmarket: 570939,
			},
		},
	],
	rarity: "Promo",
	dexId: [251],
}

export default card
