import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マホミル" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "敵に 襲われたら たいあたり。 クリームまみれにして みえなくするか おいしさに 驚かせて 逃げだす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801302,
				tcgplayer: 630213,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [868],
}

export default card
