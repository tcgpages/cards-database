import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "オーロットVMAX" },
	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 320,
	types: ["Grass"],
	stage: "VMAX",
	evolveFrom: { ja: "オーロットV" },

	attacks: [
		{
			name: { ja: "ミッシングフォレスト" },
			damage: "40×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のトラッシュにあるサポートの枚数×40ダメージ。" },
		},
		{
			name: { ja: "ダイジュモク" },
			damage: 180,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569492 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [709],
}

export default card
