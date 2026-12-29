import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のヤジロン" },
	illustrator: "Atsuko Ujiie",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコミスト" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダメージぞうふく" },
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784246,
				tcgplayer: 612892,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784246,
				tcgplayer: 612892,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [343],
}

export default card
