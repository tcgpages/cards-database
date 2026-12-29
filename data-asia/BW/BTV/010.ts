import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "デスマス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "古代の 墓に 埋葬された 人の 魂から 生まれた。 昔の 記憶が 残っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604665 },
		},
	],
	rarity: "None",
	dexId: [562],
}

export default card
