import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ワタッコ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "いちど かぜに のってしまうと わたほうしを たくみに あやつって せかいいっしゅう だってしてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポポッコ" },

	attacks: [
		{
			name: { ja: "みんなでアタック" },
			damage: "10×",
			cost: ["Grass"],
			effect: { ja: "おたがいの場のポケモンの数×10ダメージ。" },
		},
		{
			name: { ja: "リーフガード" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669922,
				tcgplayer: 608010,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669922,
				tcgplayer: 608081,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [189],
}

export default card
