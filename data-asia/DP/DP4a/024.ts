import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "しんかいちょうさで はっけんされた めずらしい ポケモン。１おくねんの あいだ すがたが かわっていない。" },
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "こだいのよびごえ" },
			cost: [],
			effect: { ja: "自分の山札から、名前に「～の化石」とつくトレーナーを3枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ねむりのうず" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分と相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698684,
				tcgplayer: 606787,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698684,
				tcgplayer: 606787,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [369],
}

export default card
