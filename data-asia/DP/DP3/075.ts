import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Takao Unno",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "ちちゅうで くらしている ポケモン。 くらい ちかに いるため あかるい たいようが にがて。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "アンダードロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の下からカードを1枚引く。" },
		},
		{
			name: { ja: "どろかけ" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698846,
				tcgplayer: 605906,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698846,
				tcgplayer: 605906,
			},
		},
	],
	rarity: "Common",
	dexId: [50],
}

export default card
