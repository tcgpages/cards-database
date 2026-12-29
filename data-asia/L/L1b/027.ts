import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ヌオー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "のんびりとした せいかくで およいでいては かわぞこの いわや ふなぞこに あたまを ぶつけている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウパー" },

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "マッドショット" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670020,
				tcgplayer: 608262,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670020 },
		},
	],
	rarity: "Holo Rare",
	dexId: [195],
}

export default card
