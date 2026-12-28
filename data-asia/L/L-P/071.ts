import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガ" },
	illustrator: "Yuri Umemura",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "おおあめと おおつなみで うみを ひろげた しんわの ポケモン。 グラードンと はげしく たたかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はめつのつなみ" },
			cost: ["Water", "Water", "Water", "Water"],
			effect: {
				ja: "コインを1回投げオモテなら、相手のポケモン全員に、それぞれ40ダメージ。ウラなら、自分のポケモン全員に、それぞれ40ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608610,
				cardmarket: 566211,
			},
		},
	],
	rarity: "Promo",
	dexId: [382],
}

export default card
