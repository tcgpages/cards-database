import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴリランダーV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "もりのうたげ" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から草タイプのたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ウッドハンマー" },
			damage: 220,
			cost: ["Grass", "Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570191 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [812],
}

export default card
