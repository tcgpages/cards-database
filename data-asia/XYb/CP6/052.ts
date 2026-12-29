import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "地面に 穴を 掘って 住む。 自分に 危険が 迫ると 丸くなって 身を まもる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "すなかけ" },
			damage: 10,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562508,
				tcgplayer: 606158,
			},
		},
	],
	rarity: "Common",
	dexId: [27],
}

export default card
