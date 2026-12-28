import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ヒトツキ" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "大昔 この 剣に よって 殺された 人間の 魂が ヒトツキの 魂に なっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スライスブレード" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570238 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [679],
}

export default card
