import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "パラセクト" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "背中の キノコが 育つほど ばらまかれる キノコの 胞子の 効果は 強力になる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パラス" },

	attacks: [
		{
			name: { ja: "カラフルほうし" },
			cost: ["Colorless"],
			effect: {
				ja: "自分のポケモンを3匹選ぶ。その後、選んだ数ぶんまでの、ちがうタイプの基本エネルギーを自分の山札から選び、選んだポケモンにそれぞれ1枚ずつつける。そして山札を切る。",
			},
		},
		{
			name: { ja: "シザークロス" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563038,
				tcgplayer: 605238,
			},
		},
	],
	rarity: "None",
	dexId: [47],
}

export default card
