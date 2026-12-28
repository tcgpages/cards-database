import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ハリマロン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "普段 やわらかい 頭の トゲは 力を こめると 鋭く とがり 岩をも つらぬくほど 硬くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミサイルばり" },
			damage: "10×",
			cost: ["Grass"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564434,
				tcgplayer: 603153,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564434,
				tcgplayer: 603153,
			},
		},
	],
	rarity: "Common",
	dexId: [650],
}

export default card
