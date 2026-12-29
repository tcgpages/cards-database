import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "しょうきのかぜ" },
			damage: "50×",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが受けている特殊状態の数×50ダメージ。" },
		},
		{
			name: { ja: "アロマスリープ" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669142,
				tcgplayer: 608699,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 608699 },
		},
	],
	rarity: "None",
	dexId: [470],
}

export default card
