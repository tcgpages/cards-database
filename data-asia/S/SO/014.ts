import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ゼラオラ" },
	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "雷が 落ちるのと 同じ 速さで 敵に 急接近。 鋭い ツメで 八つ裂きに する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワイルドボルト" },
			damage: 70,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 681841 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [807],
}

export default card
