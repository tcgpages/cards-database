import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "フサフサの 体毛で 体が 覆われて いるので 氷の 上を 転がっても 冷たくない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たまころがり" },
			damage: "30×",
			cost: ["Water", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563778,
				tcgplayer: 603786,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563778,
				tcgplayer: 603786,
			},
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
