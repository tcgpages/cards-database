import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ジグザグマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784414,
				tcgplayer: 613585,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784414,
				tcgplayer: 613585,
			},
		},
	],
	rarity: "Common",
	dexId: [263],
}

export default card
