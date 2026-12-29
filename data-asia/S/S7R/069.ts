import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモスV" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "さかまくほのお" },
			damage: "20+",
			cost: ["Fire"],
			effect: { ja: "自分のトラッシュにある基本エネルギーをすべて相手に見せ、その枚数×20ダメージ追加。その後、見せたエネルギーを山札にもどして切る。" },
		},
		{
			name: { ja: "だいもんじ" },
			damage: 160,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569481 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [637],
}

export default card
