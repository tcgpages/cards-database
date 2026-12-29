import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ニョロゾ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ぜんしんの ひふは しめっているが おなかの うずまきの ぶぶんの かんしょくは すべすべと している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニョロモ" },

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "なぐる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670012,
				tcgplayer: 608254,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670012,
				tcgplayer: 608325,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [61],
}

export default card
