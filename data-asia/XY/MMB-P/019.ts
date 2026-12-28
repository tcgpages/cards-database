import { Card } from "../../../interfaces"
import Set from "../MMB-P"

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
			type: "normal",
			thirdParty: {
				cardmarket: 792446,
				tcgplayer: 606417,
			},
		},
	],
	rarity: "None",
	dexId: [645],
}

export default card
