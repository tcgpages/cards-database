import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ストリンダー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "１５０００ボルトもの 電気を 発生させることが できる。 どんな 相手も 舐めている。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレズン" },

	attacks: [
		{
			name: { ja: "リスクテイカー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の山札を上から5枚トラッシュする。ウラなら、自分の山札を上から5枚トラッシュする。" },
		},
		{
			name: { ja: "でんげき" },
			damage: 160,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570300 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [849],
}

export default card
