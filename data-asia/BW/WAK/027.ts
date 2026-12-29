import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "あらゆる ものが だす 波動を 読みとることで １キロ先に いる 相手の 気持ちも 理解できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "マグナムパンチ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567929 },
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
