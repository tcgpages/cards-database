import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "パラス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "からだが おおきくなると せなかから とうちゅうかそう という キノコが はえてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "もろはのツメ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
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
				cardmarket: 669997,
				tcgplayer: 608239,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669997 },
		},
	],
	rarity: "Common",
	dexId: [46],
}

export default card
