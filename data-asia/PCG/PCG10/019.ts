import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "オニゴーリ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "シンクロニシティー" },
			effect: { ja: "場に「プリムのスタジアム」があるなら、このポケモンが相手のワザによって受けるダメージは、「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "こなゆき" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765694 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765694 },
		},
	],
	rarity: "Uncommon",
	dexId: [362],
}

export default card
