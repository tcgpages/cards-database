import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "エイパム" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "たかい きの うえで くらしている。 えだから えだへ とびうつるとき シッポで たくみに バランスをとる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "テールコード" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個、ベンチポケモンにつけ替える。［相手のベンチポケモンがいないなら、このワザは失敗。］" },
		},
		{
			name: { ja: "テールスマッシュ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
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
				cardmarket: 670049,
				tcgplayer: 608291,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670049,
				tcgplayer: 608362,
			},
		},
	],
	rarity: "Common",
	dexId: [190],
}

export default card
