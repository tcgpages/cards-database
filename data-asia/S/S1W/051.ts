import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ウッウV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 200,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "くちばしキャッチ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "スピットシュート" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュし、相手のポケモン1匹に、160ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568564 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [845],
}

export default card
