import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "いじげん くうかんを じゆうに いどうできるように プログラムを しゅうせいしたが ミスした らしい。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポリゴン2" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じげんてんそう" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、自分のトラッシュのグッズを1枚、相手に見せてから、山札の上にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "あやしいこうせんβ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに「レインボーエネルギー」がついていないなら、このポケモンにも20ダメージを与え、このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668852 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668852 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668852 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668852 },
		},
	],
	rarity: "Holo Rare",
	dexId: [474],
}

export default card
