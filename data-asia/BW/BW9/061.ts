import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "異次元でも 活躍 できるよう プログラムを 修正 したが ねらい通りには いかなかった。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポリゴン2" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "プラズマトランス" },
			effect: { ja: "自分のポケモンについている「プラズマエネルギー」を1個選び、自分の別のポケモンにつけ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "トライアタック" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567573 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567573 },
		},
	],
	rarity: "Rare",
	dexId: [474],
}

export default card
