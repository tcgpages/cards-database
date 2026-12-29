import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シャンデラ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "シャンデラの 炎に 包まれると 魂が 吸い取られ 燃やされる。 抜け殻の 体 だけが 残る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ランプラー" },

	attacks: [
		{
			name: { ja: "ソウルバーナー" },
			damage: "10+",
			cost: ["Fire"],
			effect: { ja: "自分の山札を上から5枚トラッシュし、その中のポケモンの枚数×60ダメージ追加。その後、トラッシュされた炎ポケモンを、好きなだけベンチに出す。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598404,
				cardmarket: 470969,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [609],
}

export default card
