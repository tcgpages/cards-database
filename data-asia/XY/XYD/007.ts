import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "ゼクロム" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "尻尾で 電気を 作り出す。 全身を 雷雲に 隠して イッシュ地方の 空を 飛ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エナジーストリーム" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ライトニングボール" },
			damage: 100,
			cost: ["Fire", "Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563707,
				tcgplayer: 605185,
			},
		},
	],
	rarity: "None",
	dexId: [644],
}

export default card
