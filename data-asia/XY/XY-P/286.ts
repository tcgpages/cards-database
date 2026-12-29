import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カイリキーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "おにギレ" },
			damage: "20×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×20ダメージ。このポケモンをこんらんにする。" },
		},
		{
			name: { ja: "クレイジーハンマー" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンが特殊状態なら、80ダメージを追加。その後、このポケモンの特殊状態をすべて回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602190,
				cardmarket: 554148,
			},
		},
	],
	rarity: "Promo",
	dexId: [68],
}

export default card
