import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "ブラックキュレムEX" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ブラックバリスタ" },
			damage: 200,
			cost: ["Water", "Water", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604951,
				cardmarket: 568020,
			},
		},
	],
	rarity: "None",
	dexId: [646],
}

export default card
