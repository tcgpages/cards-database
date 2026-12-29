import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "リーフィアVMAX" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 310,
	types: ["Grass"],
	stage: "VMAX",
	evolveFrom: { ja: "リーフィアV" },

	attacks: [
		{
			name: { ja: "くさむすび" },
			damage: "60×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるためのエネルギーの数×60ダメージ。" },
		},
		{
			name: { ja: "ダイリーフ" },
			damage: 170,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570550 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [470],
}

export default card
