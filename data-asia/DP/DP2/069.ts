import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ほっぺたに どくぶくろを もつ。 あいての すきを ついて もうどくを にじませている ゆびを つきさす。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "ぶきみなおと" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「サポーター」を出して使えない。" },
		},
		{
			name: { ja: "ゆびでつく" },
			damage: 20,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699063,
				tcgplayer: 605791,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699063,
				tcgplayer: 605791,
			},
		},
	],
	rarity: "Common",
	dexId: [453],
}

export default card
