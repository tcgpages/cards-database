import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "たかい ちのうを もち にんげんの ことばを りかいする。あらそいを きらう やさしい ポケモンだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ラスターフロート" },
			effect: { ja: "自分の場に「ラティアス」がいるなら、このポケモンの「にげるエネルギー」は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "むげんのつばさ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608585,
				cardmarket: 566170,
			},
		},
	],
	rarity: "Promo",
	dexId: [381],
}

export default card
