import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン2" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "さらに けんきゅうが すすめられ のうりょくが たかまった。ときどき プログラムにない しぐさを みせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポリゴン" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "マッピング" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の山札の「スタジアム」を1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "3Dアタック" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668851,
				tcgplayer: 608442,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668851 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668851 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668851 },
		},
	],
	rarity: "Common",
	dexId: [233],
}

export default card
