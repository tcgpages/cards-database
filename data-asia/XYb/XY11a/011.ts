import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "背中の アームから 体内の 水蒸気を 噴射する。 山 ひとつ 吹き飛ばす 威力。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パワーヒーター" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "自分のベンチポケモンを2匹選び、トラッシュから炎エネルギーを、選んだポケモンにそれぞれ1枚ずつつける。" },
		},
		{
			name: { ja: "ばくねつほう" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562629,
				tcgplayer: 603258,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562629 },
		},
	],
	rarity: "Rare",
	dexId: [721],
}

export default card
