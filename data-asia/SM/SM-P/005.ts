import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サッポロのピカチュウ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たくさんの ピカチュウを 集め 発電所を 造る 計画が 最近 発表 された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リニューアルオープン！" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "スノーパーティ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598082,
				cardmarket: 468384,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card
