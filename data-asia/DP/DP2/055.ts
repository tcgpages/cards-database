import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーナ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "きけんを かんじると ぜんしんの トゲを さかだてる。ニドリーノに くらべて トゲの そだちが おそい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♀" },
	level: 25,

	attacks: [
		{
			name: { ja: "きゅうしゅつ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの「ポケモン」を2枚まで選び、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699049,
				tcgplayer: 605876,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699049,
				tcgplayer: 605876,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [30],
}

export default card
