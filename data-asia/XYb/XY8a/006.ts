import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "コフキムシ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "体を 覆う 粉が 体温を 調節するので どんな 気候や 風土の 地域でも 暮らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いとをはく" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563324,
				tcgplayer: 604041,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563324 },
		},
	],
	rarity: "Common",
	dexId: [664],
}

export default card
