import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "フィオネ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "あたたかい うみに すむ ポケモン。 あたまの うきぶくろを ふくらませて なみまを ただよい えさを さがす。" },
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "しんかのねがい" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、自分のポケモン1匹から進化する「進化カード」を1枚選び、そのポケモンの上にのせ、進化させる。その後、山札を切る。" },
		},
		{
			name: { ja: "みずのはどう" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698617,
				tcgplayer: 606863,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698617,
				tcgplayer: 606863,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [489],
}

export default card
