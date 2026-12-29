import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "クルマユ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "薄暗く じめじめした 場所を 好み 自分の 周りにある 落ち葉を 食べて 一日 過ごす。" },
	stage: "Stage1",
	evolveFrom: { ja: "クルミル" },

	attacks: [
		{
			name: { ja: "くるまる" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "ふいをつく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568399,
				tcgplayer: 601632,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568399,
				tcgplayer: 601632,
			},
		},
	],
	rarity: "Common",
	dexId: [541],
}

export default card
