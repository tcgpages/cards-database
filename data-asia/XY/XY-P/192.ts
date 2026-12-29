import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "リーフィアEX" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "しぜんのいぶき" },
			damage: "90+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、30ダメージを追加し、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602096,
				cardmarket: 553668,
			},
		},
	],
	rarity: "Promo",
	dexId: [470],
}

export default card
