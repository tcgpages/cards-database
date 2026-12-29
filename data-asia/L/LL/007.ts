import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "だえきでさそう" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "からめてすいとる" },
			damage: 30,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668941,
				tcgplayer: 608626,
			},
		},
	],
	rarity: "Rare",
	dexId: [455],
}

export default card
