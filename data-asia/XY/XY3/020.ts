import { Card } from "../../../interfaces"
import Set from "../XY3"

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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564075,
				tcgplayer: 603521,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564075 },
		},
	],
	rarity: "Double rare",
	dexId: [537],
}

export default card
