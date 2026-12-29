import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "ガラル サンダーV" },
	illustrator: "5ban Graphics",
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
			thirdParty: {
				cardmarket: 588131,
				tcgplayer: 596041,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [145],
}

export default card
