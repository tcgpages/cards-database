import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "オドシシ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ツノを みつめていると わっかの ちゅうしんに すいこまれそうな ふしぎな きぶんに なってしまう。" },
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: [],
			effect: { ja: "自分の山札の「サポーター」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "おどしのツノ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手が進化していないなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698879,
				tcgplayer: 605980,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698879,
				tcgplayer: 605980,
			},
		},
	],
	rarity: "Common",
	dexId: [234],
}

export default card
