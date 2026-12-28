import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ヒメンカ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "そよ風で くるくる 回りながら 楽しそうに 歌う 愛らしさに 魅せられ 育てる 人が 多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを3枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481744,
				tcgplayer: 594915,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [829],
}

export default card
