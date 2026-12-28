import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エンペルトBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "BREAK",
	evolveFrom: { ja: "エンペルト" },

	attacks: [
		{
			name: { ja: "エンペラーコマンド" },
			damage: "30×",
			cost: ["Water", "Colorless"],
			effect: { ja: "相手の場のポケモンの数×30ダメージ。" },
		},
	],

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [395],
}

export default card
