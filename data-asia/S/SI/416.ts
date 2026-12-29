import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "グランブルV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "いかりのキバ" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
		{
			name: { ja: "ブルダッシュ" },
			damage: 190,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 588126,
				tcgplayer: 596036,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [210],
}

export default card
