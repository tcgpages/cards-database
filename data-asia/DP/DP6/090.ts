import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "うまれたときから しっぽに ほのおが ともっている。ほのおが きえたとき その いのちは おわって しまう。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690649,
				tcgplayer: 608119,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690649 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [4],
}

export default card
