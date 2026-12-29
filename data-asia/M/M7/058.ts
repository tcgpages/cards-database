import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "シュバルゴ" },
	illustrator: "Shiburingaru",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "槍を 構え 敵へ 突撃。  ネギガナイトとの 決闘を  描いた 絵画が 有名。" },
	stage: "Stage1",
	evolveFrom: { ja: "カブルモ" },

	attacks: [
		{
			name: { ja: "きへいづき" },
			damage: "50×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の場のたねポケモンの数×50ダメージ。" },
		},
		{
			name: { ja: "アイアンランス" },
			damage: 120,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735223 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [589],
}

export default card
