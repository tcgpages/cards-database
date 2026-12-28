import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "タイレーツ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ヘイチョーと 呼ばれる １匹と ヘイと 呼ばれる ５匹で ひとつ。 ヘイチョーの 命令は 絶対。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "チームアタック" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチの、名前に「タイレーツ」とつくポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570230 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [870],
}

export default card
