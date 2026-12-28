import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "テッポウオ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "ねらいは せいかく。 ふきだす みずは 100メートルさきで うごく えものに かならず めいちゅうする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669942,
				tcgplayer: 608030,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669942,
				tcgplayer: 608101,
			},
		},
	],
	rarity: "Common",
	dexId: [223],
}

export default card
