import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "バチンキー" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "２本の スティックで 激しい ビートを 刻める バチンキーほど 仲間たちの 尊敬を 集める。" },
	stage: "Stage1",
	evolveFrom: { ja: "サルノリ" },

	attacks: [
		{
			name: { ja: "ちょうはつ" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "ダブルアタック" },
			damage: "60×",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568519 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [811],
}

export default card
