import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シルヴァディ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "その名は タイプ：ヌルを 初めて この姿に 進化 させた 少年に よって 名づけられた。" },
	stage: "Stage1",
	evolveFrom: { ja: "タイプ：ヌル" },

	attacks: [
		{
			name: { ja: "ギアスキャン" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にあるグッズを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "シザークロス" },
			damage: "90+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598198,
				cardmarket: 469004,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [773],
}

export default card
