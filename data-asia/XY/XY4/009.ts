import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ヒノヤコマ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "火の粉を クチバシから 飛ばして 草むらを 焦がし 驚いて 飛び出した 獲物を 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤヤコマ" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "かえん" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563967,
				tcgplayer: 603564,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563967 },
		},
	],
	rarity: "Common",
	dexId: [662],
}

export default card
