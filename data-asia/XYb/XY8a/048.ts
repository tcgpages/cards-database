import { Card } from "../../../interfaces"
import Set from "../XY8a"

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
			name: { ja: "どうじづき" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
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
				cardmarket: 563366,
				tcgplayer: 604003,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563366 },
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
