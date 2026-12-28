import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "電気エネルギーを ためすぎて ぱんぱんに 膨らんだ マルマインが 風に 流されてくることが ある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "エレキボール" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568902 },
		},
	],
	rarity: "None",
	dexId: [101],
}

export default card
