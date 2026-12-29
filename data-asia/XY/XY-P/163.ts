import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ジュカインEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ストロングスラッシュ" },
			damage: 130,
			cost: ["Grass", "Grass", "Grass"],
			effect: { ja: "次の自分の番、このポケモンは「ストロングスラッシュ」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602067,
				cardmarket: 553523,
			},
		},
	],
	rarity: "Promo",
	dexId: [254],
}

export default card
