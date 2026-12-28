import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ハブネーク" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくをためる" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをどくにする。" },
		},
		{
			name: { ja: "ポイズンエフェクト" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このポケモンがどくなら、60ダメージを追加。その後、このポケモンのどくを回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668953,
				tcgplayer: 608638,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [336],
}

export default card
