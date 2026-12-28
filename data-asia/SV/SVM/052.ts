import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアスex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
		},
		{
			name: { ja: "ライジングホーン" },
			damage: "120+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンex」なら、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801295,
				tcgplayer: 630206,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [716],
}

export default card
