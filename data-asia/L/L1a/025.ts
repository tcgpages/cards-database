import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オーダイル" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "あまごい" },
			effect: { ja: "自分の番に何回でも使える。自分の手札の水エネルギーを1枚、自分の水ポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロクランチ" },
			damage: "60+",
			cost: ["Water", "Water", "Water", "Water"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669939,
				tcgplayer: 608027,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669939 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [160],
	suffix: "Prime",
}

export default card
