import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "レパルダス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "気配を 殺して 接近する。 相手が 気づく 前に 背後から 忍び寄り 仕留めてしまうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョロネコ" },

	attacks: [
		{
			name: { ja: "ちょうはつ" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "ふいうち" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンに悪エネルギーがついているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569969,
				tcgplayer: 600863,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569969,
				tcgplayer: 600863,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [510],
}

export default card
