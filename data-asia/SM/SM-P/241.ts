import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼラオラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "両手足の ツメを 帯電させ 相手を 八つ裂き。 かわされても 飛び散る 電撃で 感電させる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ワイルドボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 598318 },
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [807],
}

export default card
