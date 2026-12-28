import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ムックル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "にどづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690634,
				tcgplayer: 608224,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690634,
				tcgplayer: 608224,
			},
		},
	],
	rarity: "Common",
	dexId: [396],
}

export default card
