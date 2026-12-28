import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "ドータクンに いのりを ささげると あめが ふり さくもつを そだてると こだいの ひとびとは しんじていた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },

	attacks: [
		{
			name: { ja: "でんせつのぎしき" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを1組、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "エネリフレクト" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個、自分のベンチポケモンにつけ替える。［自分のベンチポケモンがいないなら、この効果はなくなる。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668842 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668842 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668842,
				tcgplayer: 608514,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668842 },
		},
	],
	rarity: "Rare",
	dexId: [437],
}

export default card
