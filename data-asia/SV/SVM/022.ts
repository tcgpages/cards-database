import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "レシラムex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ほのおのつばさ" },
			damage: 40,
			cost: ["Fire"],
		},
		{
			name: { ja: "バーンアウト" },
			damage: 200,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801249,
				tcgplayer: 630176,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [643],
}

export default card
