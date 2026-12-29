import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "山を まるごと 縄張りに する。 キズが 多い ボスゴドラほど 戦っているので 侮れない。" },
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },

	attacks: [
		{
			name: { ja: "メガトンパンチ" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "つきあげる" },
			damage: "50+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567940 },
		},
	],
	rarity: "None",
	dexId: [306],
}

export default card
