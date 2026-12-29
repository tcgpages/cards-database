import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "リザードンV" },
	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "やきつくす" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 180,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681828,
				tcgplayer: 594016,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [6],
}

export default card
