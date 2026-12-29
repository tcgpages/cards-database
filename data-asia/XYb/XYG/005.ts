import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "あらゆる ものが 出す 波動を 読みとることで １キロ先に いる 相手の 気持ちも 理解できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "せいけんづき" },
			damage: 40,
			cost: ["Fighting"],
		},
		{
			name: { ja: "マグナムキック" },
			damage: 70,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562927,
				tcgplayer: 605403,
			},
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
