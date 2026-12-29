import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ドードー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "２つの 頭の 脳みそは テレパシーのような 力で 気持ちを 通じ合わせているらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "ドードーびん" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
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
				cardmarket: 563432,
				tcgplayer: 604073,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563432 },
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
