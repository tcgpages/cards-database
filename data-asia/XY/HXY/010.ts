import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "マフォクシー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "杖の 先端で 燃える 炎を 見つめて 精神統一すると 未来の 出来事を 見通せる。" },
	stage: "Stage2",
	evolveFrom: { ja: "テールナー" },

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "だいもんじ" },
			damage: 120,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564563 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 606190 },
		},
	],
	rarity: "None",
	dexId: [655],
}

export default card
