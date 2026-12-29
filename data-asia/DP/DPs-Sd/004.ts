import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "コンセント" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の雷エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ブレイクボール" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690535,
				tcgplayer: 609072,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690535,
				tcgplayer: 609072,
			},
		},
	],
	rarity: "None",
	dexId: [100],
}

export default card
