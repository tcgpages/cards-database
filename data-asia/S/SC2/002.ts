import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "リザードンVMAX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 330,
	types: ["Fire"],
	stage: "VMAX",
	evolveFrom: { ja: "リザードンV" },

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "キョダイゴクエン" },
			damage: 300,
			cost: ["Fire", "Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 594286 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [6],
}

export default card
