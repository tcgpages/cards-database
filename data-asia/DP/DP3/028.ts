import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "いちまんねんの じゅみょうを もつと いわれている。ふさふさの しっぽは ながいきの シンボルとして にんき。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },
	level: 28,

	attacks: [
		{
			name: { ja: "おおなみ" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "次の自分の番、自分は「おおなみ」を使えない。" },
		},
		{
			name: { ja: "こうらアタック" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698796,
				tcgplayer: 605997,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698796,
				tcgplayer: 605997,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [8],
}

export default card
