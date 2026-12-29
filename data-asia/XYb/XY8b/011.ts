import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "バオップ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "火山の 洞穴で 暮らす。 頭の ふさの 中が 燃えていて ３００度の 高温になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563394,
				tcgplayer: 604103,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563394 },
		},
	],
	rarity: "Common",
	dexId: [513],
}

export default card
