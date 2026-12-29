import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "フワライド" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "ひるまは ねぼけて うかんでいるが ゆうがた たいぐんで とんでいく。いきさきは だれも しらない。" },
	stage: "Stage1",
	evolveFrom: { ja: "フワンテ" },
	level: 40,

	attacks: [
		{
			name: { ja: "かぜでおくる" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから、「ポケモン」と「サポーター」を合計5枚まで選び、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。" },
		},
		{
			name: { ja: "ばくえん" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [426],
}

export default card
