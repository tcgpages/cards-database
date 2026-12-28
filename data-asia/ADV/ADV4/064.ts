import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "フォレトス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "クヌギダマ" },

	attacks: [
		{
			name: { ja: "ダブルメタルボール" },
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "バックスピン" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784266,
				tcgplayer: 612859,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784266,
				tcgplayer: 612859,
			},
		},
	],
	rarity: "Rare",
	dexId: [205],
}

export default card
