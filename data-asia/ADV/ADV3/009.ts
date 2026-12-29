import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "マグカルゴex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "マグマッグ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "やまをとかす" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "ようがんりゅう" },
			damage: "40+",
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784329,
				tcgplayer: 613004,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784329,
				tcgplayer: 613004,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [219],
}

export default card
