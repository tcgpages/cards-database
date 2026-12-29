import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ニョロトノ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "３匹以上 ニョロトノが 集まると かならず 怒鳴るような 鳴き声で 合唱を はじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おうじゃのうた" },
			effect: { ja: "このポケモンがいるかぎり、自分の「ニョロモ」「ニョロゾ」「ニョロボン」の、ワザに必要な無エネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイパーボイス" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564073,
				tcgplayer: 603514,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564073 },
		},
	],
	rarity: "Uncommon",
	dexId: [186],
}

export default card
