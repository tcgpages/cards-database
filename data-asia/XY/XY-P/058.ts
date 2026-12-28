import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メレシー" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "地下深くの 高温 高圧な 環境で 生まれた。 頭の 石から エネルギーを 放つ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ジュエルアーマー" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ころころタックル" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601963,
				cardmarket: 552989,
			},
		},
	],
	rarity: "Promo",
	dexId: [703],
}

export default card
