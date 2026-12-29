import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ブリガロンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ミサイルばり" },
			damage: "40×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×40ダメージ。" },
		},
		{
			name: { ja: "ワイルドタックル" },
			damage: 120,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601934,
				cardmarket: 552844,
			},
		},
	],
	rarity: "Promo",
	dexId: [652],
}

export default card
