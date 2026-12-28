import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "ゼクロムEX" },
	illustrator: "shizurow",
	category: "Pokemon",
	hp: 180,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "かがやくツメ" },
			damage: "50+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ストロングボルト" },
			damage: 150,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604709,
				cardmarket: 569371,
			},
		},
	],
	rarity: "None",
	dexId: [644],
}

export default card
