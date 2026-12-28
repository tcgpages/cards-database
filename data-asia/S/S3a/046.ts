import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ハガネールV" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 250,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "レイジングハンマー" },
			damage: "30+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
		{
			name: { ja: "アイアンタックル" },
			damage: 210,
			cost: ["Metal", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571973 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [208],
}

export default card
