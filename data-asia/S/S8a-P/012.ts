import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー☆" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ダークレイ" },
			effect: { ja: "このパワーは、自分の番に、このカードを手札からベンチに出したとき、1回使うことができる。相手の手札から、オモテを見ないでカードを1枚選び出し、トラッシュする。" },
		},
	],

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594630 },
		},
	],
	rarity: "Classic Collection",
	dexId: [197],
}

export default card
