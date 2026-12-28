import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "レシラムEX" },
	illustrator: "shizurow",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "かがやくツメ" },
			damage: "50+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ブレイブファイヤー" },
			damage: 150,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604689,
				cardmarket: 569386,
			},
		},
	],
	rarity: "None",
	dexId: [643],
}

export default card
