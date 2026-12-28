import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ヒンバス" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "一番 みすぼらしい ポケモン。 水草の 多い 川底で 大勢 集まって 暮らしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぷかぷか" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも10ダメージ。" },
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
				cardmarket: 563776,
				tcgplayer: 603747,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563776,
				tcgplayer: 603747,
			},
		},
	],
	rarity: "Common",
	dexId: [349],
}

export default card
