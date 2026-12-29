import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サトシのピカチュウ" },
	illustrator: "2017 Pikachu Project",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "パートナーである トレーナーの 帽子を かぶった ちょっと 珍しい ピカチュウの 姿。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "かみなり" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598148,
				cardmarket: 468729,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card
