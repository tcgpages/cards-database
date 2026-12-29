import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "スリープ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "たべたユメは ぜんぶ おぼえている。 こどもの ユメのほうが おいしいので めったに おとなの ユメはたべない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむりにさそう" },
			cost: ["Psychic"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをねむりにする。" },
		},
		{
			name: { ja: "ひっぱたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670031,
				tcgplayer: 608273,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670031,
				tcgplayer: 608344,
			},
		},
	],
	rarity: "Common",
	dexId: [96],
}

export default card
