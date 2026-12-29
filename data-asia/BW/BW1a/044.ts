import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "しっぽで お互いの 体を なでて あいさつ。 しっぽの 手入れを 欠かさず いつも きれいにしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スイープビンタ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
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
				cardmarket: 570034,
				tcgplayer: 600814,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570034,
				tcgplayer: 600814,
			},
		},
	],
	rarity: "Common",
	dexId: [572],
}

export default card
