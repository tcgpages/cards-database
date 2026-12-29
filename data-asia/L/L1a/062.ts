import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オドシシ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ツノの まがりぐあいが まわりの くうきの ながれを びみょうにかえ ふしぎな くうかんを つくりだす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを2枚まで、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "つのでまどわす" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669976,
				tcgplayer: 608064,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669976 },
		},
	],
	rarity: "Common",
	dexId: [234],
}

export default card
