import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "はがねのずつき" },
			damage: "50+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "レイジングハンマー" },
			damage: "60+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563909 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563909 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [306],
}

export default card
