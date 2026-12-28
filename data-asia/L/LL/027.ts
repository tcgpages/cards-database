import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "アブソル" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "わざわいのめ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札からポケモンをベンチに出すとき、そのポケモンにダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブラッディクロー" },
			damage: 70,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分の手札のポケモンを1枚、ロストゾーンにおく。ロストゾーンにおけないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 668961 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [359],
	suffix: "Prime",
}

export default card
