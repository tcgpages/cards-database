import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ゴクリン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "からだの ほとんどが いぶくろ。 きょうりょくな いえきで のみこんだ ものを たちまち しょうかする。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "ドわすれ" },
			cost: ["Colorless"],
			effect: { ja: "相手のワザを1つ選ぶ。次の相手の番、その相手は、そのワザを使えない。" },
		},
		{
			name: { ja: "いえき" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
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
				cardmarket: 698370,
				tcgplayer: 606969,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698370,
				tcgplayer: 606969,
			},
		},
	],
	rarity: "Common",
	dexId: [316],
}

export default card
