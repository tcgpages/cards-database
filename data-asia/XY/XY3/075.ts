import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "進化のとき 姿と 能力が 変わることで きびしい 環境に 対応する 珍しい ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーしんか" },
			effect: {
				ja: "この特性は、自分の手札から基本エネルギーをこのポケモンにつけたとき、1回使える。つけたエネルギーと同じタイプの、このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564130,
				tcgplayer: 603459,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564130 },
		},
	],
	rarity: "Common",
	dexId: [133],
}

export default card
