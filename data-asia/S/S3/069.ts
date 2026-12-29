import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "２つの 体は 双子よりも 近い。 べつの 体同士だと いまいち うまく 噛み合わない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えんぐん" },
			cost: ["Metal"],
			effect: { ja: "自分の山札から鋼ポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568775 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [599],
}

export default card
