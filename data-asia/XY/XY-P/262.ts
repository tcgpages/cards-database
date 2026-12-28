import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤドランEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "なまける" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「60」回復する。次の自分の番、このポケモンはワザが使えない。" },
		},
		{
			name: { ja: "ひらめきスプラッシュ" },
			damage: 100,
			cost: ["Water", "Water", "Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602166,
				cardmarket: 554023,
			},
		},
	],
	rarity: "Promo",
	dexId: [80],
}

export default card
