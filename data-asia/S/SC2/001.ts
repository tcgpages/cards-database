import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "リザードンV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 220,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 594285 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [6],
}

export default card
