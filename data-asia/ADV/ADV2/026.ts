import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ネイティオ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ネイティ" },

	attacks: [
		{
			name: { ja: "サイコインパクト" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784400,
				tcgplayer: 613583,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784400 },
		},
	],
	rarity: "Rare",
	dexId: [178],
}

export default card
