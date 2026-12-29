import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "チャオブー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "体内の 炎が 燃え上がると 動きの キレと スピードが 増す。 ピンチになると 煙を 噴き出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポカブ" },

	attacks: [
		{
			name: { ja: "ニトロチャージ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ヒートスタンプ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569862 },
		},
	],
	rarity: "None",
	dexId: [499],
}

export default card
