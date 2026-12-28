import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴリランダーVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Grass"],
	stage: "VMAX",
	evolveFrom: { ja: "ゴリランダーV" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 50,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダイレンダ" },
			damage: "130+",
			cost: ["Grass", "Grass", "Grass", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている草エネルギーを3枚まで選び、トラッシュする。その場合、トラッシュした枚数×50ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570192 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [812],
}

export default card
