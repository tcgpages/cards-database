import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル サンダーV" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 200,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "とうそうほんのう" },
			effect: { ja: "相手の場の「ポケモンV」の数ぶん、このポケモンがワザを使うための無エネルギーは少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "らいめいげり" },
			damage: 170,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570441 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [145],
}

export default card
