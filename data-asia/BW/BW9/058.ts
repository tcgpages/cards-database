import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "クリムガン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "ドリュウズや イワークが 掘った 狭い トンネルを 走りまわって するどいツメで 獲物を 捕らえる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おおぶり" },
			damage: 40,
			cost: ["Fire"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "ひきさく" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567570,
				tcgplayer: 602719,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567570,
				tcgplayer: 602719,
			},
		},
	],
	rarity: "Common",
	dexId: [621],
}

export default card
