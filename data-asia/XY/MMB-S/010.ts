import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "ガマゲロゲEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ブルブルパンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、相手は手札からグッズを出して使えない。" },
		},
		{
			name: { ja: "グレネードハンマー" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "自分のベンチポケモンを2匹選び、そのポケモンにも、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792321,
				tcgplayer: 606461,
			},
		},
	],
	rarity: "None",
	dexId: [537],
}

export default card
