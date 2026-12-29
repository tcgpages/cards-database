import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "鍛えられた ルカリオは 波動を 使い １キロ先に だれがいるのか どんな気持ちか さえも わかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "キック" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "マッハストレート" },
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
			thirdParty: { cardmarket: 568912 },
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
