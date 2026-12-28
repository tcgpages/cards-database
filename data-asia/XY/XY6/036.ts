import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "トゲピー" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "寝ている トゲピーを うまく 立たせることが できれば 幸せに なれるとの 言い伝えがある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てんしのキッス" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手は山札を1枚引く。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563645,
				tcgplayer: 603878,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563645,
				tcgplayer: 603878,
			},
		},
	],
	rarity: "Common",
	dexId: [175],
}

export default card
