import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "キリンリキ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "シッポにも ちいさな のうがある。 ちかよると においに はんのうして かみついて くるので ちゅうい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みせつける" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の基本エネルギーを2枚まで、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "サイコショット" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669974,
				tcgplayer: 608062,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669974,
				tcgplayer: 608171,
			},
		},
	],
	rarity: "Common",
	dexId: [203],
}

export default card
