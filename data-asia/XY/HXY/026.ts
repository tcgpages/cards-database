import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "１日に 食べ物を ４００キロ 食べないと 気がすまない。 食べ終わると 眠ってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "10+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "かいりき" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564579,
				tcgplayer: 606215,
			},
		},
	],
	rarity: "None",
	dexId: [143],
}

export default card
