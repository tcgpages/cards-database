import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ランドロス" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "ランドロスが 訪れる 土地は 作物が たくさん 実るため 畑の神様 と 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちからのさけび" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "スカイラリアット" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564111,
				tcgplayer: 603489,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564111 },
		},
	],
	rarity: "Rare",
	dexId: [645],
}

export default card
