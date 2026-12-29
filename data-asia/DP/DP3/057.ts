import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ベトベター" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "どぶがわの ヘドロが つきからの エックスせんを あびて うまれた。 きたない ばしょに あらわれる。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "どろばくだん" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でろでろ" },
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698826,
				tcgplayer: 605921,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698826,
				tcgplayer: 605921,
			},
		},
	],
	rarity: "Common",
	dexId: [88],
}

export default card
