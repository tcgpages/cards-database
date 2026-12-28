import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "シッポを ふりまわして あいてを なぎたおし するどい ツメで ズタズタに ひきさいてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },
	level: 32,

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690650,
				tcgplayer: 608120,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690650,
				tcgplayer: 608120,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [5],
}

export default card
