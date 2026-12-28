import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ゴクリン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "からだの ほとんどが いぶくろ。 きょうりょくな いえきで のみこんだ ものを たちまち しょうかする。" },
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "よだれ" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675971 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675971,
				tcgplayer: 609409,
			},
		},
	],
	rarity: "None",
	dexId: [316],
}

export default card
