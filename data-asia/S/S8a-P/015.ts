import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトex" },
	illustrator: "Masahiko Ishii",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },
	suffix: "ex",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ふういん" },
			effect: {
				ja: "このパワーは、このポケモンがバトル場にいるなら、自分の番に1回使うことができる。相手のポケモンに「封印マーカー」を1個のせる。「封印マーカー」がのっているポケモンは、ポケパワーを使うことができず、ポケボディーもはたらかない。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かえんだま" },
			damage: 80,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の炎エネルギーを1個選び、自分のベンチポケモンにつけ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594627 },
		},
	],
	rarity: "Classic Collection",
	dexId: [282],
}

export default card
