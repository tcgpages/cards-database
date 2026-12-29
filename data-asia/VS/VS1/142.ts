import { Card } from "../../../interfaces"
import Set from "../VS1"

const card: Card = {
	set: Set,
	name: { ja: "R団のバンギラス" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "デストロイビーム" },
			cost: ["Darkness"],
		},
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 554721,
				tcgplayer: 647554,
			},
		},
	],
	rarity: "None",
	dexId: [248],
}

export default card
