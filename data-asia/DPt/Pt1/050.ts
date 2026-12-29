import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "きけんよち" },
			effect: { ja: "このポケモンは、相手のワザの効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ディープポイズン" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手がどくなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678637,
				tcgplayer: 607080,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678637,
				tcgplayer: 607080,
			},
		},
	],
	rarity: "Rare",
	dexId: [454],
	suffix: "SP",
}

export default card
