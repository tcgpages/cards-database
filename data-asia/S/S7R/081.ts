import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドスVMAX" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 330,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "ギャラドスV" },

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 120,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ダイボウクン" },
			damage: 240,
			cost: ["Water", "Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569493 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [130],
}

export default card
