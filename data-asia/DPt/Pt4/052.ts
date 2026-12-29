import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "マクノシタ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "マグナムパンチ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676185,
				tcgplayer: 607695,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676185,
				tcgplayer: 607695,
			},
		},
	],
	rarity: "Common",
	dexId: [296],
}

export default card
