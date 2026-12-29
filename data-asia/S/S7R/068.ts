import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "オーロットV" },
	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 210,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "いのちをすいとる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "シャドークロー" },
			damage: 120,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569480 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [709],
}

export default card
