import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ハブネーク" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "せんぞだいだい ザングースと たたかってきた。しっぽの やいばを いわで とぎ たたかいに そなえる。" },
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "しっぽのやいば" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「トレーナー」を出して使えない。" },
		},
		{
			name: { ja: "ポイズンテール" },
			damage: "30+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698697,
				tcgplayer: 606791,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698697,
				tcgplayer: 606791,
			},
		},
	],
	rarity: "Common",
	dexId: [336],
}

export default card
