import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィアGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Fairy"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "マジカルリボン" },
			cost: ["Fairy"],
			effect: { ja: "自分の山札にある好きなカードを3枚まで、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ようせいのかぜ" },
			damage: 110,
			cost: ["Fairy", "Colorless", "Colorless"],
		},
		{
			name: { ja: "プリエールGX" },
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹と、そのポケモンについているすべてのカードを、相手の手札にもどす。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598400,
				cardmarket: 470174,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [700],
}

export default card
